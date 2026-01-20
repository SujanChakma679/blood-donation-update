import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import emailjs from '@emailjs/browser';
import FormInput from "../../components/FormInput/FormInput";
import Swal from "sweetalert2";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send email using EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: 'sujanchakma679@gmail.com',
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.email
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      Swal.fire({
        title: "Message Sent!",
        text: "Thank you for contacting us. We'll get back to you soon.",
        icon: "success",
        timer: 3000,
        showConfirmButton: false
      });
      
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to send message. Please try again later.",
        icon: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-pink-gradient mb-8">
        <div className="section-container text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            We're here to help. Reach out to us anytime.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-bg mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card-consistent hover:scale-105 transition-transform">
            <div className="card-consistent-body text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-full">
                  <Phone className="text-purple-600" size={32} />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              <p className="text-base-content/70">+1 (555) 123-4567</p>
              <p className="text-base-content/70">+1 (555) 987-6543</p>
            </div>
          </div>

          <div className="card-consistent hover:scale-105 transition-transform">
            <div className="card-consistent-body text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-rose-100 dark:bg-rose-900 p-4 rounded-full">
                  <Mail className="text-rose-600" size={32} />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">Email</h3>
              <p className="text-base-content/70">support@blooddonation.org</p>
              <p className="text-base-content/70">info@blooddonation.org</p>
            </div>
          </div>

          <div className="card-consistent hover:scale-105 transition-transform">
            <div className="card-consistent-body text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-emerald-100 dark:bg-emerald-900 p-4 rounded-full">
                  <MapPin className="text-emerald-600" size={32} />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">Address</h3>
              <p className="text-base-content/70">123 Health Street</p>
              <p className="text-base-content/70">Medical City, MC 12345</p>
            </div>
          </div>

          <div className="card-consistent hover:scale-105 transition-transform">
            <div className="card-consistent-body text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-full">
                  <Clock className="text-blue-600" size={32} />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">Hours</h3>
              <p className="text-base-content/70">24/7 Emergency Support</p>
              <p className="text-base-content/70">Mon-Fri: 9AM - 6PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-bg-full mb-8">
        <div className="section-container">
          <div className="max-w-2xl mx-auto">
            {/* Contact Form */}
            <div className="card-consistent">
              <div className="card-consistent-body">
                <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <FormInput
                    label="Your Name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />

                  <FormInput
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />

                  <FormInput
                    label="Subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="How can we help?"
                  />

                  <div className="form-group">
                    <label className="form-label">
                      Message
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell us more about your inquiry..."
                      className="form-input w-full"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gradient w-full py-3 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-bg">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            {
              question: "How quickly will I receive a response?",
              answer: "We typically respond to all inquiries within 24 hours during business days. Emergency requests are handled immediately."
            },
            {
              question: "Can I visit your office without an appointment?",
              answer: "Yes, our office is open Monday through Friday, 9 AM to 6 PM. However, we recommend scheduling an appointment for personalized assistance."
            },
            {
              question: "Do you provide support in multiple languages?",
              answer: "Yes, we have multilingual staff available to assist you in English, Spanish, and several other languages."
            }
          ].map((faq, index) => (
            <details key={index} className="card-consistent rounded-lg shadow-md overflow-hidden">
              <summary className="px-6 py-4 text-lg font-medium cursor-pointer hover:bg-base-200 transition">
                {faq.question}
              </summary>
              <div className="px-6 pb-4">
                <p className="text-base-content/70">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
