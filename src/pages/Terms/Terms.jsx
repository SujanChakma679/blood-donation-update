import React from "react";
import { FileText, CheckCircle, AlertCircle } from "lucide-react";

const Terms = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-700 via-rose-600 to-emerald-600">
        <div className="section-container text-center text-white">
          <FileText size={64} className="mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Terms of Service</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Please read these terms carefully before using our platform
          </p>
          <p className="text-white/80 mt-4">Last updated: January 13, 2026</p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="card-consistent">
            <div className="card-consistent-body">
              <h2 className="text-3xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-base-content/70">
                By accessing and using this blood donation platform, you accept and agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services.
              </p>
            </div>
          </div>

          <div className="card-consistent">
            <div className="card-consistent-body">
              <h2 className="text-3xl font-bold mb-4">2. Eligibility</h2>
              <p className="text-base-content/70 mb-4">
                To use our platform, you must:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base-content/70 ml-4">
                <li>Be at least 18 years of age</li>
                <li>Meet the medical eligibility criteria for blood donation</li>
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
              </ul>
            </div>
          </div>

          <div className="card-consistent">
            <div className="card-consistent-body">
              <h2 className="text-3xl font-bold mb-4">3. User Responsibilities</h2>
              <p className="text-base-content/70 mb-4">
                As a user of our platform, you agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base-content/70 ml-4">
                <li>Provide truthful and accurate information</li>
                <li>Keep your account information up to date</li>
                <li>Not misuse or abuse the platform</li>
                <li>Respect the privacy of other users</li>
                <li>Follow all applicable laws and regulations</li>
              </ul>
            </div>
          </div>

          <div className="card-consistent">
            <div className="card-consistent-body">
              <h2 className="text-3xl font-bold mb-4">4. Medical Disclaimer</h2>
              <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-lg mb-4 flex items-start gap-3">
                <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
                <p className="text-base-content/70">
                  This platform facilitates connections between donors and recipients but does not provide medical advice. 
                  Always consult with healthcare professionals regarding blood donation eligibility and medical concerns.
                </p>
              </div>
            </div>
          </div>

          <div className="card-consistent">
            <div className="card-consistent-body">
              <h2 className="text-3xl font-bold mb-4">5. Limitation of Liability</h2>
              <p className="text-base-content/70">
                We provide this platform "as is" and make no warranties about its reliability or suitability. 
                We are not liable for any damages arising from your use of the platform or participation in blood donation activities.
              </p>
            </div>
          </div>

          <div className="card-consistent">
            <div className="card-consistent-body">
              <h2 className="text-3xl font-bold mb-4">6. Contact Information</h2>
              <p className="text-base-content/70 mb-4">
                For questions about these terms, contact us at:
              </p>
              <div className="bg-base-200 p-4 rounded-lg">
                <p className="text-base-content/70">Email: legal@blooddonation.org</p>
                <p className="text-base-content/70">Phone: +1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
