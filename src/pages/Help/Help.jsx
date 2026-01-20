import React from "react";
import { HelpCircle, Book, Video, MessageCircle, Phone } from "lucide-react";

const Help = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-700 via-rose-600 to-emerald-600">
        <div className="section-container text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Help Center</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Find answers to your questions and get the support you need
          </p>
        </div>
      </section>

      {/* Quick Help Options */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Book className="text-purple-600" size={40} />,
              title: "Documentation",
              description: "Browse our comprehensive guides"
            },
            {
              icon: <Video className="text-rose-600" size={40} />,
              title: "Video Tutorials",
              description: "Watch step-by-step tutorials"
            },
            {
              icon: <MessageCircle className="text-emerald-600" size={40} />,
              title: "Live Chat",
              description: "Chat with our support team"
            },
            {
              icon: <Phone className="text-blue-600" size={40} />,
              title: "Call Support",
              description: "Speak with an expert"
            }
          ].map((option, index) => (
            <div key={index} className="card-consistent hover:scale-105 transition-transform cursor-pointer">
              <div className="card-consistent-body text-center">
                <div className="flex justify-center mb-4">{option.icon}</div>
                <h3 className="text-xl font-bold mb-2">{option.title}</h3>
                <p className="text-base-content/70">{option.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-base-200 py-16">
        <div className="section-container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                category: "Getting Started",
                questions: [
                  {
                    q: "How do I create an account?",
                    a: "Click the 'Register' button in the top right corner, fill in your details, and verify your email address."
                  },
                  {
                    q: "What information do I need to provide?",
                    a: "You'll need your name, email, blood group, location, and contact information."
                  }
                ]
              },
              {
                category: "Donation Process",
                questions: [
                  {
                    q: "How do I find donation requests?",
                    a: "Navigate to the 'Donation Requests' page where you can search and filter requests by location and blood type."
                  },
                  {
                    q: "Can I donate if I have a medical condition?",
                    a: "It depends on the condition. Please consult with our medical team or your doctor before donating."
                  }
                ]
              },
              {
                category: "Account Management",
                questions: [
                  {
                    q: "How do I update my profile?",
                    a: "Go to Dashboard > My Profile and click 'Edit Profile' to update your information."
                  },
                  {
                    q: "How do I change my password?",
                    a: "Visit your profile settings and click on 'Change Password' to update your credentials."
                  }
                ]
              }
            ].map((category, catIndex) => (
              <div key={catIndex}>
                <h3 className="text-2xl font-bold mb-4 text-base-content">{category.category}</h3>
                {category.questions.map((item, qIndex) => (
                  <details key={qIndex} className="collapse collapse-plus bg-base-100 shadow mb-2">
                    <summary className="collapse-title text-lg font-medium">
                      {item.q}
                    </summary>
                    <div className="collapse-content">
                      <p className="text-base-content/70">{item.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="section-container">
        <div className="card-consistent bg-gradient-to-r from-purple-600 to-rose-600 text-white">
          <div className="card-consistent-body text-center py-12">
            <HelpCircle size={64} className="mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Our support team is available 24/7 to assist you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-700 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition">
                Contact Support
              </button>
              <button className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition">
                Call: +1 (555) 123-4567
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Help;
