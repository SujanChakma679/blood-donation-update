import { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../../../context/AuthContext";

const DashboardAside = () => {
  const { role, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <aside className="w-64 min-h-screen p-5" style={{ backgroundColor: 'var(--bg-secondary)', borderRight: '1px solid var(--border-color)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading menu...</p>
      </aside>
    );
  }

   if (!role) {
    return (
      <aside className="w-64 min-h-screen p-5" style={{ backgroundColor: 'var(--bg-secondary)', borderRight: '1px solid var(--border-color)' }}>
        <p className="text-red-600 dark:text-red-400">Role not found</p>
      </aside>
    );
  }

  return (
    <aside className="w-64 min-h-screen p-5" style={{ backgroundColor: 'var(--bg-secondary)', borderRight: '1px solid var(--border-color)' }}>
      <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Dashboard</h2>

      <ul className="w-full space-y-1">
        {/* ================= DONOR MENU ================= */}
        {role === "donor" && (
          <>
            <li>
              <NavLink 
                to="/dashboard" 
                end
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                🏠 Dashboard Home
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/my-donation-requests"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                🩸 My Donation Requests
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/create-donation-request"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                ➕ Create Donation Request
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/profile"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                👤 My Profile
              </NavLink>
            </li>
          </>
        )}

        {/* ================= ADMIN MENU ================= */}
        {role === "admin" && (
          <>
            <li>
              <NavLink 
                to="/dashboard" 
                end
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                🏠 Dashboard Home
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/all-users"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                👤 All Users
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/all-blood-donation-request"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                🩸 All Blood Donation Requests
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/profile"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                👤 My Profile
              </NavLink>
            </li>
          </>
        )}

        {/* ================= VOLUNTEER MENU ================= */}
        {role === "volunteer" && (
          <>
            <li>
              <NavLink 
                to="/dashboard" 
                end
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                🏠 Dashboard Home
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/all-blood-donation-request"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                🩸 All Blood Donation Requests
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/dashboard/profile"
                className={({ isActive }) => 
                  isActive 
                    ? "block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-950 to-pink-900 text-white font-medium transition-all" 
                    : "block px-4 py-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
                }
                style={({ isActive }) => !isActive ? { color: 'var(--text-primary)' } : {}}
              >
                👤 My Profile
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </aside>
  );
};

export default DashboardAside;
