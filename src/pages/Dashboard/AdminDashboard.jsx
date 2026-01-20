import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { NavLink } from "react-router";
import { 
  Users, 
  Heart, 
  DollarSign, 
  TrendingUp,
  Activity,
  CheckCircle
} from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalFunds: 0,
    totalRequests: 0,
    pendingRequests: 0,
    completedRequests: 0,
    activeRequests: 0
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // Fetch admin stats
    axios.get("https://blood-donation-server-omega-neon.vercel.app/admin-stats")
      .then(res => {
        setStats({
          totalUsers: res.data.totalUsers || 0,
          totalFunds: res.data.totalFunds || 0,
          totalRequests: res.data.totalRequests || 0,
          pendingRequests: res.data.pendingRequests || 0,
          completedRequests: res.data.completedRequests || 0,
          activeRequests: res.data.activeRequests || 0
        });
      })
      .catch(err => console.error(err));

    // Fetch recent users
    axios.get("https://blood-donation-server-omega-neon.vercel.app/users")
      .then(res => {
        setRecentUsers(res.data.slice(0, 5));
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Welcome back, {user?.displayName || "Admin"}! 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Here's what's happening with your blood donation platform today.
        </p>
      </div>

      {/* ========================================
          OVERVIEW CARDS
          ======================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="rounded-xl shadow-md p-6" style={{ background: 'linear-gradient(to bottom right, #a855f7, #7e22ce)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Total Donors</p>
              <h3 className="text-4xl font-bold text-white">{stats.totalUsers}</h3>
              <p className="text-white/90 text-sm mt-2 flex items-center gap-1">
                <TrendingUp size={16} />
                +12% from last month
              </p>
            </div>
            <div className="bg-white/20 p-4 rounded-full">
              <Users size={32} className="text-white" />
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow-md p-6" style={{ background: 'linear-gradient(to bottom right, #f43f5e, #be123c)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Total Requests</p>
              <h3 className="text-4xl font-bold text-white">{stats.totalRequests}</h3>
              <p className="text-white/90 text-sm mt-2 flex items-center gap-1">
                <Activity size={16} />
                {stats.pendingRequests} pending
              </p>
            </div>
            <div className="bg-white/20 p-4 rounded-full">
              <Heart size={32} className="text-white" />
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow-md p-6" style={{ background: 'linear-gradient(to bottom right, #10b981, #059669)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Total Funds</p>
              <h3 className="text-4xl font-bold text-white">${stats.totalFunds}</h3>
              <p className="text-white/90 text-sm mt-2 flex items-center gap-1">
                <CheckCircle size={16} />
                From {stats.totalUsers} supporters
              </p>
            </div>
            <div className="bg-white/20 p-4 rounded-full">
              <DollarSign size={32} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          RECENT USERS TABLE
          ======================================== */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Recent Users</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-purple-900 text-white">
                  <th className="px-4 py-3 text-left rounded-tl-xl">#</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Blood Group</th>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-left rounded-tr-xl">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center py-8" style={{ color: 'var(--text-secondary)' }}>
                      Loading...
                    </td>
                  </tr>
                ) : recentUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-8" style={{ color: 'var(--text-secondary)' }}>
                      No users found
                    </td>
                  </tr>
                ) : (
                  recentUsers.map((user, index) => (
                    <tr 
                      key={user._id}
                      className="border-b hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>
                        {index + 1}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>
                        {user.name}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                        {user.email}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-purple-900 text-white px-3 py-1 rounded-3xl text-sm font-semibold">
                          {user.bloodGroup || "N/A"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                          {user.role || "donor"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          user.status === "active" 
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        }`}>
                          {user.status || "active"}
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <NavLink to="/dashboard/all-users" className="btn-gradient py-4 text-center flex items-center justify-center gap-2">
          <Users size={20} />
          View All Users
        </NavLink>
        <NavLink to="/dashboard/all-blood-donation-request" className="btn-gradient py-4 text-center flex items-center justify-center gap-2">
          <Heart size={20} />
          View All Requests
        </NavLink>
      </div>
    </div>
  );
};

export default AdminDashboard;
