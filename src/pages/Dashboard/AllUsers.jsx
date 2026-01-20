import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Shield, UserCheck, Ban, CheckCircle, XCircle } from "lucide-react";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("https://blood-donation-server-omega-neon.vercel.app/users");
      setUsers(res.data);
    } catch (err) {
      console.error("User fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Toggle block / unblock
  const handleToggleStatus = async (id, currentStatus) => {
    const action = currentStatus === "active" ? "Block" : "Unblock";

    const result = await Swal.fire({
      title: `Are you sure?`,
      text: `You want to ${action.toLowerCase()} this user`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, ${action}`,
    });

    if (!result.isConfirmed) return;

    try {
      const res = await axios.patch(
        `https://blood-donation-server-omega-neon.vercel.app/users/status/${id}`
      );

      setUsers((prev) =>
        prev.map((u) =>
          u._id === id ? { ...u, status: res.data.status } : u
        )
      );

      Swal.fire("Success!", `User ${action}ed`, "success");
    } catch (err) {
      console.error("Status update failed:", err);
      Swal.fire("Error!", "Failed to update status", "error");
    }
  };

  // Change role
  const handleChangeRole = async (id, role) => {
    const result = await Swal.fire({
      title: "Change Role?",
      text: `Make this user ${role}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, change",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.patch(`https://blood-donation-server-omega-neon.vercel.app/users/role/${id}`, { role });

      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, role } : u))
      );

      Swal.fire("Updated!", "User role updated", "success");
    } catch (err) {
      console.error("Role update failed:", err);
      Swal.fire("Error!", "Failed to update role", "error");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900 mx-auto mb-4"></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          All Users
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage user roles and account status
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card-consistent">
          <div className="card-consistent-body text-center">
            <p className="text-3xl font-bold text-purple-600">{users.length}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total Users</p>
          </div>
        </div>
        <div className="card-consistent">
          <div className="card-consistent-body text-center">
            <p className="text-3xl font-bold text-green-600">
              {users.filter(u => u.status === "active").length}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Active Users</p>
          </div>
        </div>
        <div className="card-consistent">
          <div className="card-consistent-body text-center">
            <p className="text-3xl font-bold text-blue-600">
              {users.filter(u => u.role === "admin" || u.role === "volunteer").length}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Staff Members</p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-purple-900 text-white">
                  <th className="px-4 py-3 text-left rounded-tl-xl">#</th>
                  <th className="px-4 py-3 text-left">Avatar</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left rounded-tr-xl">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr 
                    key={user._id}
                    className="border-b hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>
                      {index + 1}
                    </td>

                    <td className="px-4 py-3">
                      <img
                        src={user.photoURL}
                        alt="avatar"
                        className="w-10 h-10 rounded-full object-cover border-2"
                        style={{ borderColor: 'var(--border-color)' }}
                      />
                    </td>

                    <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>
                      {user.name}
                    </td>
                    
                    <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                      {user.email}
                    </td>
                    
                    <td className="px-4 py-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium capitalize ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                          : user.role === "volunteer"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                      }`}>
                        {user.role}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          user.status === "active"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {/* Block / Unblock */}
                        <button
                          onClick={() =>
                            handleToggleStatus(user._id, user.status)
                          }
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg transition text-sm font-medium ${
                            user.status === "active"
                              ? "bg-red-600 text-white hover:bg-red-700"
                              : "bg-green-600 text-white hover:bg-green-700"
                          }`}
                        >
                          {user.status === "active" ? (
                            <>
                              <Ban size={14} />
                              Block
                            </>
                          ) : (
                            <>
                              <CheckCircle size={14} />
                              Unblock
                            </>
                          )}
                        </button>

                        {/* Make Volunteer */}
                        {user.role !== "volunteer" && (
                          <button
                            onClick={() =>
                              handleChangeRole(user._id, "volunteer")
                            }
                            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                          >
                            <UserCheck size={14} />
                            Make Volunteer
                          </button>
                        )}

                        {/* Make Admin */}
                        {user.role !== "admin" && (
                          <button
                            onClick={() =>
                              handleChangeRole(user._id, "admin")
                            }
                            className="inline-flex items-center gap-1 px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm font-medium"
                          >
                            <Shield size={14} />
                            Make Admin
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllUsers;
