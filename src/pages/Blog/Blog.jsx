import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Calendar, User, ArrowRight, BookOpen, TrendingUp } from "lucide-react";
import emailjs from '@emailjs/browser';
import Swal from "sweetalert2";

const Blog = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const blogPosts = [
    {
      id: 1,
      title: "The Importance of Regular Blood Donation",
      excerpt: "Learn why regular blood donation is crucial for maintaining a stable blood supply and how it benefits both donors and recipients.",
      author: "Dr. Sarah Johnson",
      date: "January 10, 2026",
      image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&h=400&fit=crop",
      category: "Health"
    },
    {
      id: 2,
      title: "Understanding Blood Types and Compatibility",
      excerpt: "A comprehensive guide to blood types, what makes them unique, and why compatibility matters in blood transfusions.",
      author: "Michael Chen",
      date: "January 8, 2026",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=400&fit=crop",
      category: "Education"
    },
    {
      id: 3,
      title: "Preparing for Your First Blood Donation",
      excerpt: "Everything you need to know before donating blood for the first time, from eligibility requirements to what to expect.",
      author: "Emily Rodriguez",
      date: "January 5, 2026",
      image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=400&fit=crop",
      category: "Guide"
    },
    {
      id: 4,
      title: "Success Stories: Lives Saved Through Donation",
      excerpt: "Inspiring stories from recipients whose lives were saved by generous blood donors in their time of need.",
      author: "David Kim",
      date: "January 3, 2026",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop",
      category: "Stories"
    },
    {
      id: 5,
      title: "The Science Behind Blood Donation",
      excerpt: "Explore the fascinating science of blood donation, from collection to storage and transfusion processes.",
      author: "Dr. Sarah Johnson",
      date: "December 28, 2025",
      image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=400&fit=crop",
      category: "Science"
    },
    {
      id: 6,
      title: "Community Impact: How Your Donation Helps",
      excerpt: "Discover the ripple effect of blood donation and how one donation can impact multiple lives in your community.",
      author: "Emily Rodriguez",
      date: "December 25, 2025",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=400&fit=crop",
      category: "Community"
    }
  ];

  const categories = ["All", "Health", "Education", "Guide", "Stories", "Science", "Community"];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    
    // Validate email
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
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
          from_email: newsletterEmail,
          subscriber_email: newsletterEmail,
          message: `New newsletter subscription from: ${newsletterEmail}`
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

      setNewsletterEmail("");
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

  return (
    <div className="flex flex-col">
      {/* Hero Section - Professional Design */}
      <section className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' }}>
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <BookOpen size={20} />
              <span className="font-medium">Knowledge Hub</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Blood Donation
              <span className="block bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                Insights & Stories
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
              Explore articles, guides, and inspiring stories about the life-saving impact of blood donation
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 text-white">
              <div className="flex items-center gap-2">
                <BookOpen size={24} />
                <div className="text-left">
                  <div className="text-2xl font-bold">{blogPosts.length}</div>
                  <div className="text-sm text-white/80">Articles</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={24} />
                <div className="text-left">
                  <div className="text-2xl font-bold">10K+</div>
                  <div className="text-sm text-white/80">Readers</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <User size={24} />
                <div className="text-left">
                  <div className="text-2xl font-bold">5</div>
                  <div className="text-sm text-white/80">Authors</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 border-b" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <div className="section-container">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-lg"
                    : ""
                }`}
                style={
                  selectedCategory !== category
                    ? {
                        backgroundColor: 'var(--bg-card)',
                        color: 'var(--text-primary)',
                        border: '2px solid var(--border-color)'
                      }
                    : {}
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-container">
        <div className="mb-6">
          <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Featured Article</h2>
        </div>
        <div className="card-consistent lg:flex lg:flex-row overflow-hidden shadow-xl">
          <img 
            src={filteredPosts[0]?.image || blogPosts[0].image} 
            alt={filteredPosts[0]?.title || blogPosts[0].title}
            className="lg:w-1/2 h-64 lg:h-auto object-cover"
          />
          <div className="card-consistent-body lg:w-1/2">
            <span className="inline-block bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-3 py-1 rounded-full text-sm font-semibold mb-3">
              {filteredPosts[0]?.category || blogPosts[0].category}
            </span>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {filteredPosts[0]?.title || blogPosts[0].title}
            </h2>
            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
              {filteredPosts[0]?.excerpt || blogPosts[0].excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              <span className="flex items-center gap-1">
                <User size={16} />
                {filteredPosts[0]?.author || blogPosts[0].author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={16} />
                {filteredPosts[0]?.date || blogPosts[0].date}
              </span>
            </div>
            <button 
              onClick={() => navigate(`/blog/${filteredPosts[0]?.id || blogPosts[0].id}`)}
              className="btn-gradient inline-flex items-center gap-2"
            >
              Read Full Article
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-base-200 py-16">
        <div className="section-container">
          <h2 className="section-title">
            {selectedCategory === "All" ? "Latest Articles" : `${selectedCategory} Articles`}
          </h2>
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>
                No articles found matching your search.
              </p>
            </div>
          ) : (
            <div className="card-grid">
              {filteredPosts.slice(1).map((post) => (
                <div key={post.id} className="card-consistent hover:shadow-2xl transition-shadow">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="card-consistent-image"
                  />
                  <div className="card-consistent-body">
                    <span className="inline-block bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                      {post.category}
                    </span>
                    <h3 className="card-consistent-title">{post.title}</h3>
                    <p className="card-consistent-description">{post.excerpt}</p>
                    <div className="card-consistent-meta">
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {post.date}
                      </span>
                    </div>
                    <div className="card-consistent-footer">
                      <button 
                        onClick={() => navigate(`/blog/${post.id}`)}
                        className="btn-gradient w-full"
                      >
                        Read Article
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-container">
        <div 
          className="rounded-2xl shadow-lg overflow-hidden border-2"
          style={{ 
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="text-center py-12 px-6">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Subscribe to Our Newsletter
            </h2>
            <p className="mb-6 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Get the latest articles, donation tips, and success stories delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                disabled={isSubmitting}
                className="flex-1 px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                style={{ 
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-color)'
                }}
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className="btn-gradient px-6 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
