import { useContext, useEffect, useState } from "react";
import { useParams, NavLink } from "react-router";
import Swal from "sweetalert2";
import AxiosSecure from "../../Hooks/Axios/AxiosSecure";
import { AuthContext } from "../../context/AuthContext";
import { 
  ArrowLeft, 
  Heart, 
  MapPin, 
  Building2, 
  Calendar, 
  Clock, 
  User, 
  Mail,
  Droplet
} from "lucide-react";


const DonationRequestDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  // Fetch request details
  useEffect(() => {
    AxiosSecure.get(`/donation-requests/${id}`)
      .then((res) => {
        setRequest(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  // Donate handler
  const handleConfirmDonate = async () => {
    try {
      const donateInfo = {
        donorName: user?.displayName,
        donorEmail: user?.email,
        donationStatus: "inprogress",
      };

      const res = await AxiosSecure.patch(
        `/donation-requests/${id}/donate`,
        donateInfo
      );

      if (res.data.modifiedCount > 0) {
        setRequest((prev) => ({
          ...prev,
          ...donateInfo,
        }));
        setOpenModal(false);
        Swal.fire("Success", "Donation confirmed!", "success");
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900 mx-auto mb-4"></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <Heart className="mx-auto mb-4" style={{ color: 'var(--text-secondary)' }} size={64} />
          <p className="text-xl" style={{ color: 'var(--text-primary)' }}>Request not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Blood Donation Request Details
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Review the donation request information
        </p>
      </div>

      {/* Main Card */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          {/* Blood Group Badge - Large and Prominent */}
          <div className="flex justify-center mb-6">
            <div className="bg-purple-900 text-white px-8 py-4 rounded-2xl text-center">
              <Droplet className="mx-auto mb-2" size={32} />
              <p className="text-sm opacity-90">Blood Group</p>
              <p className="text-4xl font-bold">{request.bloodGroup}</p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center mb-6">
            <span className={`inline-block px-6 py-2 rounded-full text-sm font-medium ${
              request.donationStatus === "pending"
                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                : request.donationStatus === "inprogress"
                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                : request.donationStatus === "done"
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
            }`}>
              Status: {request.donationStatus}
            </span>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recipient Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                Recipient Information
              </h3>
              
              <div className="flex items-start gap-3">
                <User className="mt-1 flex-shrink-0" style={{ color: 'var(--text-secondary)' }} size={20} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Recipient Name</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{request.recipientName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="mt-1 flex-shrink-0" style={{ color: 'var(--text-secondary)' }} size={20} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Hospital</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{request.hospitalName}</p>
                </div>
              </div>
            </div>

            {/* Location & Time */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                Location & Schedule
              </h3>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 flex-shrink-0" style={{ color: 'var(--text-secondary)' }} size={20} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Location</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    {request.upazila}, {request.district}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-1 flex-shrink-0" style={{ color: 'var(--text-secondary)' }} size={20} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Donation Date</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{request.donationDate}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 flex-shrink-0" style={{ color: 'var(--text-secondary)' }} size={20} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Donation Time</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{request.donationTime}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Donor Information (if in progress) */}
          {request.donationStatus === "inprogress" && (
            <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                Donor Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <User className="mt-1 flex-shrink-0" style={{ color: 'var(--text-secondary)' }} size={20} />
                  <div>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Donor Name</p>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{request.donorName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 flex-shrink-0" style={{ color: 'var(--text-secondary)' }} size={20} />
                  <div>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Donor Email</p>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{request.donorEmail}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-3">
        {request.donationStatus === "pending" && (
          <button
            className="btn-gradient flex items-center gap-2"
            onClick={() => setOpenModal(true)}
          >
            <Heart size={18} />
            Donate Now
          </button>
        )}

        <NavLink 
          to="/dashboard" 
          className="px-6 py-3 rounded-lg border-2 font-medium transition flex items-center gap-2"
          style={{ 
            borderColor: 'var(--border-color)',
            color: 'var(--text-primary)',
            backgroundColor: 'var(--bg-card)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgb(243 232 255)'; // purple-100
            if (document.documentElement.classList.contains('dark')) {
              e.currentTarget.style.backgroundColor = 'rgb(31 41 55)'; // gray-800
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--bg-card)';
          }}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </NavLink>
      </div>

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card-consistent max-w-md w-full">
            <div className="card-consistent-body">
              <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                Confirm Donation
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Donor Name
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={user?.displayName || ""}
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{ 
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Donor Email
                  </label>
                  <input
                    type="email"
                    readOnly
                    value={user?.email || ""}
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{ 
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleConfirmDonate}
                  className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium"
                >
                  Confirm Donation
                </button>
                <button
                  onClick={() => setOpenModal(false)}
                  className="flex-1 px-6 py-3 rounded-lg border-2 font-medium transition"
                  style={{ 
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--bg-card)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgb(243 232 255)'; // purple-100
                    if (document.documentElement.classList.contains('dark')) {
                      e.currentTarget.style.backgroundColor = 'rgb(31 41 55)'; // gray-800
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationRequestDetails;
