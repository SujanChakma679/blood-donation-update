import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { NavLink } from "react-router";
import Swal from "sweetalert2";
import { 
  Heart, 
  Clock, 
  CheckCircle,
  TrendingUp,
  Calendar,
  Eye,
  Edit,
  Trash2
} from "lucide-react";

const DonorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [recentRequests, setRecentRequests] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;

    axios
      .get("https://blood-donation-server-omega-neon.vercel.app/donation-requests", {
        params: { email: user.email },
      })
      .then((res) => {
        const allRequests = res.data;
        const latestThree = allRequests.slice(0, 3);
        setRecentRequests(latestThree);
        
        // Calculate stats
        setStats({
          total: allRequests.length,
          pending: allRequests.filter(r => r.donationStatus === "pending").length,
          inProgress: allRequests.filter(r => r.donationStatus === "inprogress").length,
          completed: allRequests.filter(r => r.donationStatus === "done").length
        });
        
        setLoading(false);
      })
      .catch((err) => {
        console.error("Dashboard fetch error:", err);
        setLoading(false);
      });
  }, [user]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete this request?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(
          `https://blood-donation-server-omega-neon.vercel.app/donation-requests/${id}`
        );
        setRecentRequests((prev) => prev.filter((r) => r._id !== id));
        Swal.fire("Deleted!", "Request removed", "success");
      }
    });
  };

  const updateStatus = async (id, status) => {
    await axios.patch(
      `https://blood-donation-server-omega-neon.vercel.app/donation-requests/status/${id}`,
      { status }
    );

    setRecentRequests((prev) =>
      prev.map((r) => (r._id === id ? { ...r, donationStatus: status } : r))
    );
  };



  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Welcome back, {user?.displayName || "Donor"}! 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage your donation requests and track your impact.
        </p>
      </div>

      {/* ========================================
          OVERVIEW CARDS
          ======================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="rounded-xl shadow-md p-6" style={{ background: 'linear-gradient(to bottom right, #3b82f6, #1d4ed8)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Total Requests</p>
              <h3 className="text-4xl font-bold text-white">{stats.total}</h3>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <Heart size={28} className="text-white" />
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow-md p-6" style={{ background: 'linear-gradient(to bottom right, #eab308, #a16207)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Pending</p>
              <h3 className="text-4xl font-bold text-white">{stats.pending}</h3>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <Clock size={28} className="text-white" />
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow-md p-6" style={{ background: 'linear-gradient(to bottom right, #a855f7, #7e22ce)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">In Progress</p>
              <h3 className="text-4xl font-bold text-white">{stats.inProgress}</h3>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <TrendingUp size={28} className="text-white" />
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow-md p-6" style={{ background: 'linear-gradient(to bottom right, #22c55e, #15803d)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Completed</p>
              <h3 className="text-4xl font-bold text-white">{stats.completed}</h3>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <CheckCircle size={28} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          RECENT REQUESTS TABLE
          ======================================== */}
      {!loading && recentRequests.length > 0 && (
        <div className="card-consistent">
          <div className="card-consistent-body">
            <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Recent Donation Requests</h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-purple-900 text-white">
                    <th className="px-4 py-3 text-left rounded-tl-xl">#</th>
                    <th className="px-4 py-3 text-left">Recipient</th>
                    <th className="px-4 py-3 text-left">Location</th>
                    <th className="px-4 py-3 text-left">Date / Time</th>
                    <th className="px-4 py-3 text-left">Blood</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Donor Info</th>
                    <th className="px-4 py-3 text-left rounded-tr-xl">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {recentRequests.map((req, index) => (
                    <tr 
                      key={req._id}
                      className="border-b hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>{index + 1}</td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>{req.recipientName}</td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                        {req.district}, {req.upazila}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                        {req.donationDate} <br />
                        <span className="text-sm">{req.donationTime}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-purple-900 text-white px-3 py-1 rounded-3xl text-sm font-semibold">
                          {req.bloodGroup}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            req.donationStatus === "pending"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : req.donationStatus === "inprogress"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                              : req.donationStatus === "done"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {req.donationStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {req.donationStatus === "inprogress" ? (
                          <div>
                            <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{req.donorName}</p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                              {req.donorEmail}
                            </p>
                          </div>
                        ) : (
                          <span style={{ color: 'var(--text-secondary)' }}>—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2 flex-wrap">
                          <NavLink
                            to={`/dashboard/request/${req._id}`}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                          >
                            <Eye size={14} />
                            View
                          </NavLink>

                          {req.donationStatus === "pending" && (
                            <>
                              <NavLink
                                to={`/dashboard/edit-request/${req._id}`}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-sm"
                              >
                                <Edit size={14} />
                                Edit
                              </NavLink>

                              <button
                                onClick={() => handleDelete(req._id)}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                              >
                                <Trash2 size={14} />
                                Delete
                              </button>
                            </>
                          )}

                          {req.donationStatus === "inprogress" && (
                            <>
                              <button
                                onClick={() => updateStatus(req._id, "done")}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                              >
                                <CheckCircle size={14} />
                                Done
                              </button>

                              <button
                                onClick={() => updateStatus(req._id, "canceled")}
                                className="inline-flex items-center gap-1 px-3 py-1 border-2 rounded-lg transition text-sm"
                                style={{ 
                                  borderColor: 'var(--border-color)',
                                  color: 'var(--text-primary)',
                                  backgroundColor: 'var(--bg-card)'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = 'rgb(243 232 255)'; // purple-100
                                  e.currentTarget.style.color = 'rgb(88 28 135)'; // purple-900 for light mode
                                  if (document.documentElement.classList.contains('dark')) {
                                    e.currentTarget.style.backgroundColor = 'rgb(31 41 55)'; // gray-800
                                    e.currentTarget.style.color = 'rgb(229 231 235)'; // gray-200 for dark mode
                                  }
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                                  e.currentTarget.style.color = 'var(--text-primary)';
                                }}
                              >
                                Cancel
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <NavLink to="/dashboard/my-donation-requests" className="btn-gradient">
                View All My Requests
              </NavLink>
            </div>
          </div>
        </div>
      )}

      {/* No Requests */}
      {!loading && recentRequests.length === 0 && (
        <div className="card-consistent">
          <div className="card-consistent-body text-center py-12">
            <Heart className="mx-auto mb-4" style={{ color: 'var(--text-secondary)', opacity: 0.3 }} size={64} />
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Requests Yet</h3>
            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
              You haven't created any donation requests yet. Start by creating your first request.
            </p>
            <NavLink to="/dashboard/create-donation-request" className="btn-gradient">
              Create Your First Request
            </NavLink>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <NavLink to="/dashboard/create-donation-request" className="btn-gradient py-4 text-center">
          <Calendar className="inline mr-2" size={20} />
          Create New Request
        </NavLink>
        <NavLink to="/dashboard/my-donation-requests" className="btn-gradient py-4 text-center">
          <Heart className="inline mr-2" size={20} />
          View All Requests
        </NavLink>
      </div>
    </div>
  );
};

export default DonorDashboard;
