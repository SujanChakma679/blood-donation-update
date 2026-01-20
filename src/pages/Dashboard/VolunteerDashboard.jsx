import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { Heart, Clock, CheckCircle, Activity } from "lucide-react";

const VolunteerDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    completedRequests: 0
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all donation requests to calculate stats
    axios.get("https://blood-donation-server-omega-neon.vercel.app/donation-requests/all")
      .then(res => {
        const allRequests = res.data;
        
        // Calculate stats from all requests
        const pending = allRequests.filter(r => r.donationStatus === "pending").length;
        const completed = allRequests.filter(r => r.donationStatus === "done").length;
        
        setStats({
          totalRequests: allRequests.length,
          pendingRequests: pending,
          completedRequests: completed
        });
      })
      .catch(err => console.error("Error fetching stats:", err));

    // Fetch recent pending requests
    axios.get("https://blood-donation-server-omega-neon.vercel.app/donation-requests/pending")
      .then(res => {
        setRecentRequests(res.data.slice(0, 5));
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching requests:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Welcome, {user?.displayName || "Volunteer"}! 👋
        </h1>
        <p className="text-base-content/70">
          Monitor and manage blood donation requests across the platform.
        </p>
      </div>

      {/* ========================================
          OVERVIEW CARDS
          ======================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-consistent bg-gradient-to-br from-blue-500 to-blue-700 text-white">
          <div className="card-consistent-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Total Requests</p>
                <h3 className="text-4xl font-bold">{stats.totalRequests}</h3>
                <p className="text-white/80 text-sm mt-2 flex items-center gap-1">
                  <Activity size={16} />
                  All time
                </p>
              </div>
              <div className="bg-white/20 p-4 rounded-full">
                <Heart size={32} />
              </div>
            </div>
          </div>
        </div>

        <div className="card-consistent bg-gradient-to-br from-yellow-500 to-yellow-700 text-white">
          <div className="card-consistent-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Pending</p>
                <h3 className="text-4xl font-bold">{stats.pendingRequests}</h3>
                <p className="text-white/80 text-sm mt-2 flex items-center gap-1">
                  <Clock size={16} />
                  Needs attention
                </p>
              </div>
              <div className="bg-white/20 p-4 rounded-full">
                <Clock size={32} />
              </div>
            </div>
          </div>
        </div>

        <div className="card-consistent bg-gradient-to-br from-green-500 to-green-700 text-white">
          <div className="card-consistent-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Completed</p>
                <h3 className="text-4xl font-bold">{stats.completedRequests}</h3>
                <p className="text-white/80 text-sm mt-2 flex items-center gap-1">
                  <CheckCircle size={16} />
                  Lives saved
                </p>
              </div>
              <div className="bg-white/20 p-4 rounded-full">
                <CheckCircle size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          RECENT REQUESTS TABLE
          ======================================== */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          <h3 className="text-xl font-bold mb-4">Recent Pending Requests</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ borderColor: 'var(--border-color)' }}>
              <thead>
                <tr className="bg-purple-900 text-white">
                  <th className="border px-4 py-3 text-left rounded-tl-xl" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>#</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>Recipient</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>Blood Group</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>Location</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>Date</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>Time</th>
                  <th className="border px-4 py-3 text-left rounded-tr-xl" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="border text-center py-4" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>Loading...</td>
                  </tr>
                ) : recentRequests.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="border text-center py-4" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
                      No pending requests
                    </td>
                  </tr>
                ) : (
                  recentRequests.map((req, index) => (
                    <tr key={req._id} className="hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors">
                      <td className="border px-4 py-3" style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>{index + 1}</td>
                      <td className="border px-4 py-3" style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>{req.recipientName}</td>
                      <td className="border px-4 py-3" style={{ borderColor: 'var(--border-color)' }}>
                        <span className="inline-block bg-purple-900 text-white px-3 py-1 rounded-3xl text-sm font-semibold">
                          {req.bloodGroup || "N/A"}
                        </span>
                      </td>
                      <td className="border px-4 py-3" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>{req.district}, {req.upazila}</td>
                      <td className="border px-4 py-3" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>{req.donationDate}</td>
                      <td className="border px-4 py-3" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>{req.donationTime}</td>
                      <td className="border px-4 py-3" style={{ borderColor: 'var(--border-color)' }}>
                        <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                          {req.donationStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={() => navigate('/dashboard/all-blood-donation-request')}
          className="btn-gradient py-4"
        >
          View All Requests
        </button>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
