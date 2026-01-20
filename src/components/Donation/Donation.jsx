import React, { useContext, useState } from "react";
import Swal from "sweetalert2";
import useAxios from "../../Hooks/Axios/UseAxios/useAxios";
import { AuthContext } from "../../context/AuthContext";


const Donation = () => {
  const axiosInstance = useAxios();
  const { user } = useContext(AuthContext);

  const [amount, setAmount] = useState(30);
  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleDonate = async (e) => {
    e.preventDefault();

    // ✅ HARD VALIDATION
    if (typeof amount !== "number" || amount <= 0) {
      return Swal.fire("Error", "Enter a valid donation amount", "error");
    }

    const donationData = {
      donationAmount: amount, 
      name,
      email,
    };

    try {
      const res = await axiosInstance.post("/create-payment", donationData);

      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        throw new Error("Stripe URL missing");
      }

    } catch (error) {
      console.error("Donation error:", error.response?.data || error.message);
      Swal.fire("Error", "Payment failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="w-full max-w-2xl">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-purple-950 to-pink-900 mb-4">
            <span className="text-4xl">🩸</span>
          </div>
          <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Make a Difference Today
          </h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Your contribution helps save lives and supports our blood donation mission
          </p>
        </div>

        {/* Main Card */}
        <div className="card-consistent">
          <div className="card-consistent-body p-8">

            <form onSubmit={handleDonate}>
              {/* Amount Selection */}
              <div className="mb-8">
                <label className="block text-sm font-semibold mb-4 uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>
                  Select Donation Amount
                </label>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[30, 50, 100].map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => setAmount(amt)}
                      className={`relative px-6 py-5 rounded-xl font-bold text-xl transition-all transform hover:scale-105 ${
                        amount === amt 
                          ? "bg-gradient-to-r from-purple-950 to-pink-900 text-white shadow-lg" 
                          : "border-2 hover:border-purple-600 hover:shadow-md"
                      }`}
                      style={amount !== amt ? { 
                        borderColor: 'var(--border-color)', 
                        color: 'var(--text-primary)',
                        backgroundColor: 'var(--bg-card)'
                      } : {}}
                    >
                      <span className="text-sm opacity-75">$</span>
                      {amt}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl font-bold" style={{ color: 'var(--text-secondary)' }}>
                    $
                  </span>
                  <input
                    type="number"
                    min={1}
                    className="form-input w-full text-xl font-semibold"
                    style={{ paddingLeft: '3rem' }}
                    value={amount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val) && val > 0) {
                        setAmount(val);
                      }
                    }}
                    placeholder="Custom amount"
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="border-t mb-8" style={{ borderColor: 'var(--border-color)' }}></div>

              {/* Personal Information */}
              <div className="mb-8">
                <label className="block text-sm font-semibold mb-4 uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>
                  Your Information
                </label>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Full Name
                    </label>
                    <input
                      className="form-input w-full"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-input w-full"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Impact Message */}
              <div className="mb-8 p-6 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">💝</div>
                  <div>
                    <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Your Impact
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      Your ${amount} donation will help us maintain our blood bank infrastructure, 
                      support donor recruitment programs, and ensure safe blood storage facilities.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-gradient w-full text-lg py-5 font-bold uppercase tracking-wide">
                Complete Donation of ${amount}
              </button>

              {/* Security Note */}
              <p className="text-center text-sm mt-4" style={{ color: 'var(--text-secondary)' }}>
                🔒 Secure payment powered by Stripe
              </p>
            </form>

          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 text-center">
          <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
            Trusted by thousands of donors worldwide
          </p>
          <div className="flex justify-center gap-6 items-center opacity-60">
            <span className="text-2xl">🏆</span>
            <span className="text-2xl">✓</span>
            <span className="text-2xl">💯</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Donation;
