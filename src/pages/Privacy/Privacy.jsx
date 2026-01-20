import React from "react";
import { Shield, Lock, Eye, FileText } from "lucide-react";

const Privacy = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-700 via-rose-600 to-emerald-600">
        <div className="section-container text-center text-white">
          <Shield size={64} className="mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Your privacy and data security are our top priorities
          </p>
          <p className="text-white/80 mt-4">Last updated: January 13, 2026</p>
        </div>
      </section>

      {/* Key Points */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: <Lock className="text-purple-600" size={40} />,
              title: "Secure Data",
              description: "Your information is encrypted and protected"
            },
            {
              icon: <Eye className="text-rose-600" size={40} />,
              title: "Transparency",
              description: "Clear information about data usage"
            },
            {
              icon: <FileText className="text-emerald-600" size={40} />,
              title: "Your Rights",
              description: "Full control over your personal data"
            }
          ].map((point, index) => (
            <div key={index} className="card-consistent">
              <div className="card-consistent-body text-center">
                <div className="flex justify-center mb-4">{point.icon}</div>
                <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                <p className="text-base-content/70">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy Content */}
      <section className="bg-base-200 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto bg-base-100 rounded-lg shadow-lg p-8 space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">1. Information We Collect</h2>
              <p className="text-base-content/70 mb-4">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base-content/70 ml-4">
                <li>Name, email address, and contact information</li>
                <li>Blood type and medical information relevant to donation</li>
                <li>Location data (district and upazila)</li>
                <li>Donation history and preferences</li>
                <li>Account credentials and profile information</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">2. How We Use Your Information</h2>
              <p className="text-base-content/70 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base-content/70 ml-4">
                <li>Connect donors with recipients in need of blood</li>
                <li>Send notifications about donation requests matching your profile</li>
                <li>Improve and personalize your experience on our platform</li>
                <li>Communicate with you about your account and our services</li>
                <li>Ensure the safety and security of our platform</li>
                <li>Comply with legal obligations and prevent fraud</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">3. Information Sharing</h2>
              <p className="text-base-content/70 mb-4">
                We do not sell your personal information. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base-content/70 ml-4">
                <li>With recipients when you respond to a donation request</li>
                <li>With healthcare providers involved in the donation process</li>
                <li>With service providers who assist in operating our platform</li>
                <li>When required by law or to protect rights and safety</li>
                <li>With your explicit consent</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">4. Data Security</h2>
              <p className="text-base-content/70">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security audits.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">5. Your Rights</h2>
              <p className="text-base-content/70 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base-content/70 ml-4">
                <li>Access and receive a copy of your personal data</li>
                <li>Correct inaccurate or incomplete information</li>
                <li>Request deletion of your personal data</li>
                <li>Object to or restrict certain processing of your data</li>
                <li>Withdraw consent at any time</li>
                <li>Lodge a complaint with a supervisory authority</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">6. Cookies and Tracking</h2>
              <p className="text-base-content/70">
                We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and improve our services. You can control cookie preferences through your browser settings.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">7. Children's Privacy</h2>
              <p className="text-base-content/70">
                Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">8. Changes to This Policy</h2>
              <p className="text-base-content/70">
                We may update this privacy policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">9. Contact Us</h2>
              <p className="text-base-content/70 mb-4">
                If you have questions or concerns about this privacy policy or our data practices, please contact us:
              </p>
              <div className="bg-base-200 p-4 rounded-lg">
                <p className="text-base-content/70">Email: privacy@blooddonation.org</p>
                <p className="text-base-content/70">Phone: +1 (555) 123-4567</p>
                <p className="text-base-content/70">Address: 123 Health Street, Medical City, MC 12345</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
