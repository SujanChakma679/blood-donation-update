import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import { Heart, User, Mail, MapPin, Building2, Calendar, Clock, MessageSquare, Droplet } from "lucide-react";

const CreateRequest = () => {
  const { user, userStatus } = useContext(AuthContext);

  // ---------- STATES ----------
  const [districts, setDistricts] = useState([]);
  const [upazilas, setUpazilas] = useState([]);

  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");

  const [formData, setFormData] = useState({
    recipientName: "",
    hospitalName: "",
    address: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    message: "",
  });

  // ---------- LOAD DISTRICT & UPAZILA ----------
  useEffect(() => {
    axios
      .get("/district.json")
      .then((res) => setDistricts(res.data.districts || res.data))
      .catch((err) => console.error("District fetch error:", err));

    axios
      .get("/upazila.json")
      .then((res) => setUpazilas(res.data.upazilas || res.data))
      .catch((err) => console.error("Upazila fetch error:", err));
  }, []);

  // ---------- HANDLE INPUT CHANGE ----------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ---------- HANDLE SUBMIT ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🚫 BLOCKED USER CHECK (FRONTEND)
    if (userStatus === "blocked") {
      Swal.fire({
        icon: "error",
        title: "Access Denied 🚫",
        text: "Your account is blocked. You cannot create a donation request.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    const donationRequest = {
      requesterName: user?.displayName,
      requesterEmail: user?.email,
      recipientName: formData.recipientName,
      district,
      upazila,
      hospitalName: formData.hospitalName,
      address: formData.address,
      bloodGroup: formData.bloodGroup,
      donationDate: formData.donationDate,
      donationTime: formData.donationTime,
      message: formData.message,
      donationStatus: "pending",
      createdAt: new Date(),
    };

    try {
      const res = await axios.post(
        "https://blood-donation-server-omega-neon.vercel.app/donation-requests",
        donationRequest
      );

      if (res.data.insertedId) {
        Swal.fire({
          icon: "success",
          title: "Request Created ✅",
          text: "Donation request created successfully!",
          timer: 2000,
          showConfirmButton: false,
        });

        // Reset form
        setFormData({
          recipientName: "",
          hospitalName: "",
          address: "",
          bloodGroup: "",
          donationDate: "",
          donationTime: "",
          message: "",
        });
        setDistrict("");
        setUpazila("");
        e.target.reset();
      }
    } catch (error) {
      console.error("Donation request error:", error);
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: "Please try again later.",
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Create Donation Request
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Fill out the form below to request blood donation
        </p>
      </div>

      {/* Form Card */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Requester Information Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                Your Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Requester Name */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <User className="inline mr-2" size={16} />
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={user?.displayName || ""}
                    readOnly
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{ 
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                  />
                </div>

                {/* Requester Email */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <Mail className="inline mr-2" size={16} />
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={user?.email || ""}
                    readOnly
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{ 
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Recipient Information Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                Recipient Information
              </h3>
              <div className="space-y-4">
                {/* Recipient Name */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <User className="inline mr-2" size={16} />
                    Recipient Name *
                  </label>
                  <input
                    type="text"
                    name="recipientName"
                    placeholder="Enter recipient's full name"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    required
                    onChange={handleChange}
                    value={formData.recipientName}
                  />
                </div>

                {/* Blood Group */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <Droplet className="inline mr-2" size={16} />
                    Blood Group *
                  </label>
                  <select
                    name="bloodGroup"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    value={formData.bloodGroup}
                    required
                    onChange={handleChange}
                  >
                    <option value="">Select Blood Group</option>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Location Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                Location Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* District */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <MapPin className="inline mr-2" size={16} />
                    District *
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    required
                  >
                    <option value="">Select District</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Upazila */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <MapPin className="inline mr-2" size={16} />
                    Upazila *
                  </label>
                  <select
                    value={upazila}
                    onChange={(e) => setUpazila(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    required
                  >
                    <option value="">Select Upazila</option>
                    {upazilas.map((u) => (
                      <option key={u.id} value={u.name}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Hospital Name */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <Building2 className="inline mr-2" size={16} />
                    Hospital Name *
                  </label>
                  <input
                    type="text"
                    name="hospitalName"
                    placeholder="Enter hospital name"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    required
                    onChange={handleChange}
                    value={formData.hospitalName}
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <MapPin className="inline mr-2" size={16} />
                    Full Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Enter full address"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    required
                    onChange={handleChange}
                    value={formData.address}
                  />
                </div>
              </div>
            </div>

            {/* Schedule Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                Donation Schedule
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Date */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <Calendar className="inline mr-2" size={16} />
                    Donation Date *
                  </label>
                  <input
                    type="date"
                    name="donationDate"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    required
                    onChange={handleChange}
                    value={formData.donationDate}
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    <Clock className="inline mr-2" size={16} />
                    Donation Time *
                  </label>
                  <input
                    type="time"
                    name="donationTime"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                    required
                    onChange={handleChange}
                    value={formData.donationTime}
                  />
                </div>
              </div>
            </div>

            {/* Message Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                Additional Information
              </h3>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <MessageSquare className="inline mr-2" size={16} />
                  Why is blood needed? *
                </label>
                <textarea
                  name="message"
                  placeholder="Please describe the reason for blood requirement..."
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                  required
                  onChange={handleChange}
                  value={formData.message}
                ></textarea>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button type="submit" className="btn-gradient w-full flex items-center justify-center gap-2">
                <Heart size={20} />
                Request Blood Donation
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateRequest;
