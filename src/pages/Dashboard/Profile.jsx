import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { User, Mail, MapPin, Droplet, Save, Upload } from "lucide-react";
import Swal from "sweetalert2";
import axios from "axios";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    bloodGroup: "",
    district: "",
    upazila: "",
    photoURL: "",
    role: "donor",
    status: "active"
  });
  const [districts, setDistricts] = useState([]);
  const [upazilas, setUpazilas] = useState([]);
  const [allUpazilas, setAllUpazilas] = useState([]);
  const [requestCount, setRequestCount] = useState(0);

  useEffect(() => {
    // Fetch user data
    if (user?.email) {
      console.log("Fetching user data for:", user.email);
      axios.get(`https://blood-donation-server-omega-neon.vercel.app/users/email/${user.email}`)
        .then(res => {
          console.log("User data received:", res.data);
          const data = res.data;
          setUserData({
            name: data.name || user.displayName || "",
            email: data.email || user.email || "",
            bloodGroup: data.bloodGroup || "",
            district: data.district || "",
            upazila: data.upazila || "",
            photoURL: data.photoURL || data.avatar || user.photoURL || "",
            role: data.role || "donor",
            status: data.status || "active"
          });
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching user data:", err);
          // Fallback to auth user data if API fails
          setUserData({
            name: user.displayName || "",
            email: user.email || "",
            bloodGroup: "",
            district: "",
            upazila: "",
            photoURL: user.photoURL || "",
            role: "donor",
            status: "active"
          });
          setLoading(false);
        });

      // Fetch user's donation requests count
      axios.get("https://blood-donation-server-omega-neon.vercel.app/donation-requests", {
        params: { email: user.email }
      })
        .then(res => setRequestCount(res.data.length))
        .catch(err => console.error(err));
    }

    // Fetch districts
    axios.get("/district.json")
      .then(res => {
        const districtData = res.data.districts || res.data;
        console.log("Districts loaded:", districtData.length);
        setDistricts(districtData);
      })
      .catch(err => console.error(err));

    // Fetch upazilas
    axios.get("/upazila.json")
      .then(res => {
        const upazilaData = res.data.upazilas || res.data;
        console.log("Upazilas loaded:", upazilaData.length);
        setAllUpazilas(upazilaData);
        setUpazilas(upazilaData);
      })
      .catch(err => console.error(err));
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));

    // Filter upazilas when district changes
    if (name === "district") {
      const selectedDistrict = districts.find(d => d.name === value);
      if (selectedDistrict) {
        const filteredUpazilas = allUpazilas.filter(
          u => u.district_id === selectedDistrict.id
        );
        setUpazilas(filteredUpazilas);
      } else {
        setUpazilas(allUpazilas);
      }
      // Reset upazila when district changes
      setUserData(prev => ({
        ...prev,
        district: value,
        upazila: ""
      }));
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      Swal.fire({
        title: "Error!",
        text: "Please select an image file",
        icon: "error"
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      Swal.fire({
        title: "Error!",
        text: "Image size should be less than 5MB",
        icon: "error"
      });
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMBB}`,
        formData
      );

      if (response.data.success) {
        const imageUrl = response.data.data.display_url;
        setUserData(prev => ({
          ...prev,
          photoURL: imageUrl
        }));
        Swal.fire({
          title: "Success!",
          text: "Image uploaded successfully",
          icon: "success",
          timer: 2000,
          showConfirmButton: false
        });
      }
    } catch (error) {
      console.error("Image upload error:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to upload image. Please try again.",
        icon: "error"
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await axios.patch(
        `https://blood-donation-server-omega-neon.vercel.app/users/${user.email}`,
        {
          name: userData.name,
          bloodGroup: userData.bloodGroup,
          district: userData.district,
          upazila: userData.upazila,
          photoURL: userData.photoURL
        }
      );

      Swal.fire({
        title: "Success!",
        text: "Profile updated successfully",
        icon: "success",
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.message || "Failed to update profile",
        icon: "error"
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900 mx-auto mb-4"></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Edit Form */}
      <div className="card-consistent max-w-4xl mx-auto">
        <div className="card-consistent-body">
          {/* Profile Header - Photo, Name, Email */}
          <div className="text-center mb-8 pb-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
            <div className="mb-4">
              <div className="w-24 h-24 rounded-full mx-auto border-4 overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
                {userData.photoURL ? (
                  <img src={userData.photoURL} alt={userData.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white text-3xl font-bold" style={{ background: 'linear-gradient(to bottom right, #a855f7, #f43f5e)' }}>
                    {userData.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              {userData.name || "User"}
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              {userData.email}
            </p>
          </div>

          <h3 className="text-xl font-bold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>
            Edit Profile Information
          </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <User className="inline mr-2" size={16} />
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={userData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                />
              </div>

              {/* Email (Read-only) */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <Mail className="inline mr-2" size={16} />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={userData.email}
                  disabled
                  className="w-full px-4 py-2 rounded-lg border cursor-not-allowed opacity-60"
                  style={{ 
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                />
                <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Email cannot be changed
                </p>
              </div>

              {/* Blood Group */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <Droplet className="inline mr-2" size={16} />
                  Blood Group *
                </label>
                <select
                  name="bloodGroup"
                  value={userData.bloodGroup}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <option value="">Select your blood group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

              {/* District */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <MapPin className="inline mr-2" size={16} />
                  District *
                </label>
                <select
                  name="district"
                  value={userData.district}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <option value="">Select your district</option>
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
                  name="upazila"
                  value={userData.upazila}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <option value="">Select your upazila</option>
                  {upazilas.map((u) => (
                    <option key={u.id} value={u.name}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Photo URL */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Photo URL
                </label>
                
                {/* Image Upload Button */}
                <div className="mb-3">
                  <label 
                    htmlFor="imageUpload" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg cursor-pointer transition-colors"
                  >
                    <Upload size={18} />
                    {uploading ? "Uploading..." : "Upload Image"}
                  </label>
                  <input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                  <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
                    Upload from your device (Max 5MB)
                  </p>
                </div>

                {/* Manual URL Input */}
                <input
                  type="url"
                  name="photoURL"
                  value={userData.photoURL}
                  onChange={handleChange}
                  placeholder="Or paste image URL here"
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                />
                <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Or manually enter an image URL
                </p>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={saving}
                className="btn-gradient w-full py-3 flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    Save Changes
                  </>
                )}
              </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
