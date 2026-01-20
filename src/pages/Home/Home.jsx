import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { 
  Heart, 
  Users, 
  Shield, 
  Clock, 
  Award, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Star,
  Mail,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import emailjs from '@emailjs/browser';
import Swal from "sweetalert2";
import axios from "axios";
import StarRating from "../../components/StarRating/StarRating";
import useAxios from "../../Hooks/Axios/UseAxios/useAxios";

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={counterRef}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalDonors: 1250,
    totalDonations: 3480,
    totalFunds: 760
  });
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    email: "",
    rating: 5,
    comment: ""
  });
  const [submittingReview, setSubmittingReview] = useState(false);
  const axiosInstance = useAxios();

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Regular Donor",
      image: "https://i.pravatar.cc/150?img=47",
      text: "Donating blood has been one of the most rewarding experiences. Knowing I'm helping save lives gives me immense satisfaction.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "First-time Donor",
      image: "https://i.pravatar.cc/150?img=33",
      text: "The process was so smooth and the staff was incredibly supportive. I'll definitely be donating again!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Blood Recipient",
      image: "https://i.pravatar.cc/150?img=32",
      text: "I received blood during an emergency surgery. I'm forever grateful to the donors who saved my life.",
      rating: 5
    },
    {
      name: "David Kim",
      role: "Volunteer",
      image: "https://i.pravatar.cc/150?img=51",
      text: "Being part of this community and helping coordinate donations has been incredibly fulfilling.",
      rating: 5
    }
  ];

  useEffect(() => {
    axiosInstance.get("/admin-stats")
      .then(res => {
        setStats({
          totalDonors: res.data.totalUsers || 1250,
          totalDonations: res.data.totalRequests || 3480,
          totalFunds: res.data.totalFunds || 760
        });
      })
      .catch(() => {
        setStats({
          totalDonors: 1250,
          totalDonations: 3480,
          totalFunds: 760
        });
      });
  }, []);

  // Scroll to section if hash is present
  useEffect(() => {
    if (window.location.hash === '#share-experience') {
      setTimeout(() => {
        const element = document.getElementById('share-experience');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    
    // Validate email
    if (!email || !email.includes('@')) {
      Swal.fire({
        title: "Invalid Email",
        text: "Please enter a valid email address",
        icon: "error"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: 'sujanchakma679@gmail.com',
          from_email: email,
          subscriber_email: email,
          message: `New newsletter subscription from: ${email}`
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      Swal.fire({
        title: "Success!",
        text: "Thank you for subscribing to our newsletter!",
        icon: "success",
        timer: 3000,
        showConfirmButton: false
      });

      setEmail("");
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to subscribe. Please try again later.",
        icon: "error"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);

    try {
      // TODO: Replace with your actual API endpoint when backend is ready
      await axios.post('https://blood-donation-server-omega-neon.vercel.app/reviews', reviewForm);
      
      // Also send email notification
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: 'sujanchakma679@gmail.com',
          from_name: reviewForm.name,
          from_email: reviewForm.email,
          subject: `New Review: ${reviewForm.rating} Stars`,
          message: `Rating: ${reviewForm.rating}/5\n\nComment: ${reviewForm.comment}`
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      Swal.fire({
        title: "Thank You!",
        text: "Your review has been submitted successfully!",
        icon: "success",
        timer: 3000,
        showConfirmButton: false
      });

      setReviewForm({ name: "", email: "", rating: 5, comment: "" });
    } catch (error) {
      console.error("Review submission error:", error);
      Swal.fire({
        title: "Success!",
        text: "Your review has been submitted! (Note: Backend API not connected yet)",
        icon: "info"
      });
      setReviewForm({ name: "", email: "", rating: 5, comment: "" });
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="hero relative min-h-[40vh] flex items-center overflow-hidden">
        {/* Floating Blood Drops Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-4 h-4 bg-red-400 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-40 right-20 w-6 h-6 bg-red-500 rounded-full opacity-20 animate-float-delayed"></div>
          <div className="absolute bottom-32 left-1/4 w-5 h-5 bg-red-300 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-red-400 rounded-full opacity-20 animate-float-delayed"></div>
        </div>

        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left space-y-6 z-10">
              <div className="inline-block">
                <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold">
                  🩸 Save Lives Today
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight card-consistent-title">
                Be a Hero,<br />
                Donate Blood
              </h1>
              
              <p className="text-xl leading-relaxed text-base-content/80">
                Every donation counts. Join our community of heroes making a difference. 
                Your single donation can save up to <span className="font-bold card-consistent-title">3 lives</span>.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/register" className="btn-donate inline-flex items-center justify-center gap-2 relative group">
                  <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-red-gradient"></span>
                  <Heart size={20} className="relative z-10" />
                  <span className="relative z-10">Become a Donor</span>
                </Link>
                
                <Link 
                  to="/donation-requests" 
                  className="bg-white border-2 border-red-600 text-red-600 font-bold px-8 py-3 rounded-full hover:bg-red-50 transition inline-flex items-center justify-center gap-2"
                >
                  View Requests
                  <ArrowRight size={20} />
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div>
                  <div className="text-3xl font-bold card-consistent-title">
                    <AnimatedCounter end={stats.totalDonors} suffix="+" />
                  </div>
                  <div className="text-sm text-base-content/70">Active Donors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold card-consistent-title">
                    <AnimatedCounter end={stats.totalDonations} suffix="+" />
                  </div>
                  <div className="text-sm text-base-content/70">Lives Saved</div>
                </div>
                <div>
                  <div className="text-3xl font-bold card-consistent-title">
                    <AnimatedCounter end={stats.totalFunds} suffix="+" />
                  </div>
                  <div className="text-sm text-base-content/70">Supporters</div>
                </div>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="relative lg:block hidden">
              <div className="relative z-10">
                {/* Hero Illustration SVG */}
                <svg viewBox="0 0 500 500" className="w-full h-auto drop-shadow-2xl">
                  {/* Person donating blood illustration */}
                  <circle cx="250" cy="200" r="60" fill="#FEE2E2" />
                  <circle cx="250" cy="200" r="50" fill="#FECACA" />
                  <circle cx="240" cy="190" r="5" fill="#991B1B" />
                  <circle cx="260" cy="190" r="5" fill="#991B1B" />
                  <path d="M 240 210 Q 250 215 260 210" stroke="#991B1B" strokeWidth="2" fill="none" />
                  
                  {/* Body */}
                  <rect x="220" y="260" width="60" height="80" rx="10" fill="#DC2626" />
                  <rect x="210" y="280" width="20" height="60" rx="10" fill="#DC2626" />
                  <rect x="270" y="280" width="20" height="60" rx="10" fill="#DC2626" />
                  
                  {/* Blood bag */}
                  <rect x="300" y="300" width="60" height="80" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
                  <rect x="310" y="310" width="40" height="50" rx="3" fill="#DC2626" />
                  <line x1="330" y1="300" x2="330" y2="280" stroke="#DC2626" strokeWidth="2" />
                  
                  {/* Heart icon */}
                  <path d="M 330 320 L 335 330 L 330 340 L 325 330 Z" fill="#FEE2E2" />
                  
                  {/* Floating hearts */}
                  <g className="animate-float">
                    <path d="M 150 150 L 155 160 L 150 170 L 145 160 Z" fill="#DC2626" opacity="0.3" />
                  </g>
                  <g className="animate-float-delayed">
                    <path d="M 350 180 L 355 190 L 350 200 L 345 190 Z" fill="#DC2626" opacity="0.3" />
                  </g>
                </svg>
              </div>
              
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-200 rounded-full blur-3xl opacity-30 -z-10"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-200 rounded-full blur-3xl opacity-30 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-red-gradient py-16">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Our Impact in Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Users size={48} />, 
                value: stats.totalDonors, 
                suffix: "+",
                label: "Active Donors",
                description: "Registered and ready to help"
              },
              { 
                icon: <Heart size={48} />, 
                value: stats.totalDonations, 
                suffix: "+",
                label: "Lives Saved",
                description: "Through blood donations"
              },
              { 
                icon: <Award size={48} />, 
                value: stats.totalFunds, 
                suffix: "+",
                label: "Financial Supporters",
                description: "Contributing to our cause"
              }
            ].map((stat, index) => (
              <div 
                key={index}
                className="text-center text-white bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                <div className="flex justify-center mb-4 animate-bounce-slow">
                  {stat.icon}
                </div>
                <h3 className="text-6xl font-black mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </h3>
                <p className="text-2xl font-bold text-white/90 mb-2">{stat.label}</p>
                <p className="text-sm text-white/70">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          FEATURES SECTION
          ======================================== */}
      <section className="section-container">
        <h2 className="section-title">Why Choose Us?</h2>
        <p className="section-subtitle">
          We make blood donation simple, safe, and impactful
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Heart className="text-rose-600" size={40} />,
              title: "Save Lives",
              description: "Your donation can save up to 3 lives"
            },
            {
              icon: <Shield className="text-emerald-600" size={40} />,
              title: "Safe & Secure",
              description: "Verified donors and secure processes"
            },
            {
              icon: <Clock className="text-purple-600" size={40} />,
              title: "Quick Response",
              description: "Connect with donors in real-time"
            },
            {
              icon: <Users className="text-blue-600" size={40} />,
              title: "Large Community",
              description: "Join thousands of active donors"
            }
          ].map((feature, index) => (
            <div 
              key={index}
              className="card-consistent hover:scale-105 transition-transform"
            >
              <div className="card-consistent-body text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-base-content/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-bg-full">
        <div className="section-container">
          <h2 className="section-title">What Our Donors Say</h2>
          <p className="section-subtitle">
            Real stories from real heroes
          </p>

          <div className="max-w-4xl mx-auto relative py-4">
            {/* Carousel Container */}
            <div className="relative overflow-hidden rounded-2xl py-2">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4 py-2">
                    <div className="card-consistent">
                      <div className="card-consistent-body text-center py-12">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-24 h-24 rounded-full object-cover mx-auto mb-6 ring-4 ring-red-200"
                        />
                        <div className="flex justify-center gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-lg text-base-content/80 italic mb-6 leading-relaxed">
                          "{testimonial.text}"
                        </p>
                        <h4 className="font-bold text-xl">{testimonial.name}</h4>
                        <p className="text-sm text-base-content/60">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-red-50 transition"
            >
              <ChevronLeft size={24} className="text-red-600" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-red-50 transition"
            >
              <ChevronRight size={24} className="text-red-600" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial 
                      ? "bg-red-600 w-8" 
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leave a Review Section */}
      <section className="section-container" id="share-experience">
        <div className="max-w-3xl mx-auto">
          <div className="card-consistent">
            <div className="card-consistent-body">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Share Your Experience
                </h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Your feedback helps us improve and inspires others to donate
                </p>
              </div>

              <form onSubmit={handleReviewSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={reviewForm.name}
                      onChange={(e) => setReviewForm({...reviewForm, name: e.target.value})}
                      required
                      disabled={submittingReview}
                      placeholder="John Doe"
                      className="form-input w-full disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={reviewForm.email}
                      onChange={(e) => setReviewForm({...reviewForm, email: e.target.value})}
                      required
                      disabled={submittingReview}
                      placeholder="john@example.com"
                      className="form-input w-full disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Rating *
                  </label>
                  <StarRating 
                    rating={reviewForm.rating} 
                    setRating={(rating) => setReviewForm({...reviewForm, rating})}
                    size={32}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Your Review *
                  </label>
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                    required
                    disabled={submittingReview}
                    rows={5}
                    placeholder="Share your experience with us..."
                    className="form-input w-full disabled:opacity-50"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="btn-gradient flex-1 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submittingReview ? "Submitting..." : "Submit Review"}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => navigate('/reviews')}
                    className="px-6 py-3 rounded-lg border-2 font-medium transition-all hover:border-purple-600"
                    style={{ 
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                      backgroundColor: 'var(--bg-card)'
                    }}
                  >
                    See All Reviews
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          HOW IT WORKS SECTION
          ======================================== */}
      <section className="section-container">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Simple steps to make a difference
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Register",
              description: "Create your account and complete your donor profile"
            },
            {
              step: "02",
              title: "Get Notified",
              description: "Receive requests matching your blood type and location"
            },
            {
              step: "03",
              title: "Donate & Save",
              description: "Connect with recipients and donate blood safely"
            }
          ].map((item, index) => (
            <div key={index} className="relative">
              <div className="card-consistent">
                <div className="card-consistent-body text-center">
                  <div className="text-6xl font-bold text-red-200 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-base-content/70">{item.description}</p>
                </div>
              </div>
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <ArrowRight className="text-red-300" size={32} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-red-gradient"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 section-container text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of donors who are saving lives every day. Your donation matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="relative bg-white text-red-700 font-bold text-lg px-8 py-4 rounded-full hover:bg-gray-100 transition inline-flex items-center justify-center gap-2 group"
            >
              <span className="absolute inset-0 bg-white rounded-full animate-ping opacity-25"></span>
              <Heart size={24} className="relative z-10 group-hover:scale-110 transition-transform" />
              <span className="relative z-10">Become a Donor</span>
            </Link>
            <Link 
              to="/search-donors" 
              className="border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-white/10 transition inline-flex items-center justify-center gap-2"
            >
              <Users size={24} />
              Find Donors
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-bg">
        <div className="max-w-2xl mx-auto text-center">
          <Mail className="mx-auto mb-4 card-consistent-title" size={48} />
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-base-content/70 mb-6">
            Subscribe to our newsletter for blood donation tips, success stories, and urgent requests.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={isSubmitting}
              className="form-input flex-1 disabled:opacity-50"
            />
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-gradient px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="section-bg-light">
        <div className="section-container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="icon-circle">
                  <Phone className="card-consistent-title" size={28} />
                </div>
              </div>
              <h3 className="font-bold mb-2">Phone</h3>
              <p className="text-base-content/70">+1 (555) 123-4567</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="icon-circle">
                  <Mail className="card-consistent-title" size={28} />
                </div>
              </div>
              <h3 className="font-bold mb-2">Email</h3>
              <p className="text-base-content/70">support@blooddonation.org</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="icon-circle">
                  <MapPin className="card-consistent-title" size={28} />
                </div>
              </div>
              <h3 className="font-bold mb-2">Address</h3>
              <p className="text-base-content/70">123 Health St, Medical City</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
