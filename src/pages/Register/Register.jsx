import React, { useContext, useEffect, useState } from "react";

import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { updateProfile } from "firebase/auth";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const Register = () => {
  const [error, setError] = useState("");
  const { createUser, setUser } = useContext(AuthContext);

  const [upazilas, setUpazilas] = useState([]);
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);
  const [upazila, setUpazila] = useState("");

  const [districts, setDistricts] = useState([]);
  const [district, setDistrict] = useState("");

  useEffect(() => {
    axios
      .get("/upazila.json")
      .then((res) => {
        setUpazilas(res.data.upazilas);
      })
      .catch((err) => console.error("Upazila fetch error:", err));

    axios
      .get("/district.json")
      .then((res) => {
        setDistricts(res.data.districts || res.data);
      })
      .catch((err) => console.error("District fetch error:", err));
  }, []);

  // 🔹 FILTER UPAZILAS BASED ON DISTRICT
  useEffect(() => {
    if (!district) {
      setFilteredUpazilas([]);
      setUpazila("");
      return;
    }

    const selectedDistrict = districts.find(
      (d) => d.name === district
    );

    if (selectedDistrict) {
      const matchedUpazilas = upazilas.filter(
        (u) => u.district_id === selectedDistrict.id
      );
      setFilteredUpazilas(matchedUpazilas);
    }
  }, [district, districts, upazilas]);

  const location = useLocation();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    const photo = form.photo;
    const file = photo.files[0];
    const blood = form.blood.value;

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=<>?{}[\]~]).{6,}$/;

    if (!passwordPattern.test(password)) {
      setError(
        "Password must be at least 6 characters, include 1 uppercase, 1 lowercase, and 1 special character."
      );
      Swal.fire({
        icon: "error",
        title: "Weak Password",
        text: "Password must be at least 6 characters, include 1 uppercase, 1 lowercase, and 1 special character.",
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Not Match",
        text: "Password must be match.",
      });
      return;
    }

    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMBB}`,
      { image: file },
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const photoURL = res.data.data.display_url;

    const formData = {
      name,
      email,
      password,
      photoURL,
      blood,
      district,
      upazila,
    };

    if (res.data.success === true) {
      setError("");

      createUser(email, password)
        .then((result) => {
          setUser(result.user);

          updateProfile(result.user, {
            displayName: name,
            photoURL,
          }).then(() => {
            axios.post("http://localhost:5000/users", formData);

            Swal.fire({
              icon: "success",
              title: "Account Created!",
              text: "Your account has been created successfully.",
            }).then(() => {
              form.reset();
              navigate(location?.state || "/");
            });
          });
        })
        .catch((error) => {
          setError(error.message);
          Swal.fire({
            icon: "error",
            title: "Registration Failed",
            text: error.message,
          });
        });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="w-full max-w-2xl">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-purple-950 to-pink-900 mb-4">
            <span className="text-4xl">🩸</span>
          </div>
          <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Join Our Community
          </h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Register to become a life-saving blood donor
          </p>
        </div>

        {/* Main Card */}
        <div className="card-consistent shadow-2xl">
          <div className="card-consistent-body p-8">

            <form onSubmit={handleRegister} className="space-y-6">
              
              {/* Personal Information Section */}
              <div>
                <h2 className="text-lg font-bold mb-4 uppercase tracking-wide flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <span>👤</span> Personal Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Full Name *
                    </label>
                    <input 
                      name="name" 
                      type="text" 
                      className="form-input w-full" 
                      placeholder="John Doe"
                      required 
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Email Address *
                    </label>
                    <input 
                      name="email" 
                      type="email" 
                      className="form-input w-full" 
                      placeholder="john@example.com"
                      required 
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Profile Photo
                  </label>
                  <input 
                    name="photo" 
                    type="file" 
                    className="form-input w-full" 
                    accept="image/*"
                  />
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Upload a clear photo of yourself (optional)
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t" style={{ borderColor: 'var(--border-color)' }}></div>

              {/* Medical & Location Information */}
              <div>
                <h2 className="text-lg font-bold mb-4 uppercase tracking-wide flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <span>📍</span> Medical & Location Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Blood Group *
                    </label>
                    <select name="blood" className="form-input w-full" required>
                      <option value="" disabled selected>
                        Select Blood Group
                      </option>
                      {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      District *
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="form-input w-full"
                      required
                    >
                      <option value="" disabled>
                        Select District
                      </option>
                      {districts.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Upazila *
                    </label>
                    <select
                      value={upazila}
                      onChange={(e) => setUpazila(e.target.value)}
                      className="form-input w-full"
                      disabled={!district}
                      required
                    >
                      <option value="" disabled>
                        {district ? 'Select Upazila' : 'Select District First'}
                      </option>
                      {filteredUpazilas.map((u) => (
                        <option key={u.id} value={u.name}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t" style={{ borderColor: 'var(--border-color)' }}></div>

              {/* Security Section */}
              <div>
                <h2 className="text-lg font-bold mb-4 uppercase tracking-wide flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <span>🔒</span> Security
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Password *
                    </label>
                    <input 
                      name="password" 
                      type="password" 
                      className="form-input w-full" 
                      placeholder="Enter password"
                      required 
                    />
                    <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                      Min 6 chars, 1 uppercase, 1 lowercase, 1 special char
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Confirm Password *
                    </label>
                    <input
                      name="confirmPassword"
                      type="password"
                      className="form-input w-full"
                      placeholder="Confirm password"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="py-3 px-4 rounded-lg text-sm bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700">
                  {error}
                </div>
              )}

              {/* Info Box */}
              <div className="p-6 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">💝</div>
                  <div>
                    <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Why Register?
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      By registering, you'll be able to respond to blood donation requests, 
                      track your donation history, and help save lives in your community.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-gradient w-full text-lg py-5 font-bold uppercase tracking-wide">
                Create Account
              </button>
            </form>

            {/* Login Link */}
            <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
              Already have an account?{" "}
              <Link to="/login" className="text-purple-700 dark:text-purple-400 hover:text-purple-500 underline font-semibold">
                Login here
              </Link>
            </p>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-8 text-center">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            🔒 Your information is secure and will never be shared
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
