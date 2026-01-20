import React, { useContext } from "react";
import { Link } from "react-router";
import { Heart, Users, Award, Target, Eye, Zap } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

const About = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-purple-950 to-pink-900">
        <div className="section-container text-center text-white animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">About Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Dedicated to connecting donors with individuals in need, creating impact one donation at a time.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card-consistent hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="card-consistent-body">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full animate-bounce-slow">
                  <Target className="text-purple-600" size={32} />
                </div>
                <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Our Mission</h2>
              </div>
              <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                To create a seamless platform that connects blood donors with recipients in need, 
                ensuring that no life is lost due to blood shortage. We strive to build a community 
                of compassionate individuals committed to saving lives through voluntary blood donation.
              </p>
            </div>
          </div>

          <div className="card-consistent hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="card-consistent-body">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-rose-100 dark:bg-rose-900 p-3 rounded-full animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
                  <Eye className="text-rose-600" size={32} />
                </div>
                <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Our Vision</h2>
              </div>
              <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                A world where every person in need of blood has immediate access to safe, 
                voluntary donors. We envision a future where blood donation is a regular part 
                of community service, and no emergency goes unmet due to blood unavailability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story with Image */}
      <section className="py-4" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="section-container">
          <h2 className="section-title pb-4 animate-slide-up">Our Story</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-slide-left">
              <img 
                src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=600&h=400&fit=crop" 
                alt="Blood donation"
                className="rounded-xl shadow-lg w-full h-auto hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="animate-slide-right space-y-6">
              <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Founded in 2020, our blood donation platform was born from a personal tragedy. 
                When our founder's family member needed an urgent blood transfusion, finding a 
                compatible donor proved to be a race against time.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                What started as a small community initiative has grown into a nationwide network 
                of over 1,250 active donors and has facilitated more than 3,480 successful donations.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Today, we're proud to be one of the leading blood donation platforms, trusted by 
                hospitals, donors, and recipients across the country.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-container">
        <h2 className="section-title animate-slide-up">Our Core Values</h2>
        <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>
          The principles that guide our work every day
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Heart className="text-rose-600" size={48} />,
              title: "Compassion",
              description: "We believe in the power of human kindness and the impact of selfless giving.",
              delay: '0.1s'
            },
            {
              icon: <Users className="text-purple-600" size={48} />,
              title: "Community",
              description: "Building a strong network of donors and recipients who support each other.",
              delay: '0.2s'
            },
            {
              icon: <Award className="text-emerald-600" size={48} />,
              title: "Excellence",
              description: "Maintaining the highest standards in safety, efficiency, and service quality.",
              delay: '0.3s'
            },
            {
              icon: <Zap className="text-yellow-600" size={48} />,
              title: "Innovation",
              description: "Leveraging technology to make blood donation more accessible and efficient.",
              delay: '0.4s'
            },
            {
              icon: <Target className="text-blue-600" size={48} />,
              title: "Transparency",
              description: "Operating with complete openness and accountability in all our processes.",
              delay: '0.5s'
            },
            {
              icon: <Eye className="text-indigo-600" size={48} />,
              title: "Integrity",
              description: "Upholding ethical standards and building trust with every interaction.",
              delay: '0.6s'
            }
          ].map((value, index) => (
            <div key={index} className="card-consistent hover:scale-105 transition-transform animate-slide-up" style={{ animationDelay: value.delay }}>
              <div className="card-consistent-body text-center">
                <div className="flex justify-center mb-4 animate-bounce-slow" style={{ animationDelay: value.delay }}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{value.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="pt-4 pb-12" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="section-container">
          <h2 className="section-title animate-slide-up">Meet Our Team</h2>
          <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Dedicated professionals working to save lives
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                name: "Dr. Sarah Johnson",
                role: "Founder & CEO",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=faces"
              },
              {
                name: "Dr. Michael Chen",
                role: "Chief Medical Officer",
                image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=faces"
              },
              {
                name: "Emily Rodriguez",
                role: "Operations Director",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=faces"
              },
              {
                name: "David Kim",
                role: "Technology Lead",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=faces"
              }
            ].map((member, index) => (
              <div key={index} className="card-consistent group animate-slide-up" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
                <div className="overflow-hidden rounded-t-xl">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="card-consistent-body text-center">
                  <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{member.name}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-container">
        <h2 className="section-title animate-slide-up">Our Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { value: "1,250+", label: "Active Donors" },
            { value: "3,480+", label: "Lives Saved" },
            { value: "50+", label: "Partner Hospitals" },
            { value: "24/7", label: "Support Available" }
          ].map((stat, index) => (
            <div key={index} className="card-consistent animate-slide-up hover:scale-105 transition-transform" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
              <div className="card-consistent-body text-center">
                <h3 className="text-5xl font-bold text-rose-600 mb-2 animate-bounce-slow" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>{stat.value}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action - Only show if user is not logged in */}
      {!user && (
        <section className="py-16" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div className="section-container text-center">
            <h2 className="text-4xl font-bold mb-6 animate-slide-up" style={{ color: 'var(--text-primary)' }}>Join Our Mission</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto animate-slide-up" style={{ color: 'var(--text-secondary)', animationDelay: '0.1s' }}>
              Be part of a community that's making a real difference. Every donation saves lives.
            </p>
            <Link 
              to="/register"
              className="inline-block bg-gradient-to-r from-purple-950 to-pink-900 text-white font-bold text-lg px-8 py-4 rounded-lg hover:shadow-xl transition animate-fade-in"
              style={{ animationDelay: '0.2s' }}
            >
              Become a Donor Today
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default About;
