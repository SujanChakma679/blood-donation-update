import React, { useContext, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import Swal from "sweetalert2";
import { Link, NavLink, useLocation } from "react-router";
import { useTheme } from "../../../context/ThemeContext";
import { Moon, Sun, Menu, X } from "lucide-react";


const Navbar = () => {
  const { user, logOutUser } = useContext(AuthContext);
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  const handleLogOutUser = () => {
    logOutUser()
      .then(() => {
        Swal.fire({
          title: "Signed Out!",
          text: "You have successfully signed out.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      })
      .catch((error) => {
        Swal.fire({
          title: "Error!",
          text: error.message,
          icon: "error",
        });
      });
  };

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-all ${
      isActive
        ? "nav-link-active text-[var(--navbar-active-text)]"
        : "text-[var(--navbar-text)] hover:bg-[var(--navbar-hover-bg)]"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block px-4 py-3 rounded-lg font-medium transition-all ${
      isActive
        ? "nav-link-active text-[var(--navbar-active-text)]"
        : "text-[var(--navbar-text)] hover:bg-[var(--navbar-hover-bg)]"
    }`;

  return (
    <nav className={`shadow-md sticky ${isDashboard ? 'top-0' : 'top-16'} z-40 mb-10`} style={{ backgroundColor: 'var(--navbar-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-8">

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 flex-1 justify-center">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/donation-requests" className={navLinkClass}>
              Donation Requests
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/blog" className={navLinkClass}>
              Blog
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
            
            {user && (
              <>
                <NavLink to="/search-donors" className={navLinkClass}>
                  Search Donors
                </NavLink>
                <NavLink to="/donation" className={navLinkClass}>
                  Donation
                </NavLink>
                <NavLink to="/financial-donations" className={navLinkClass}>
                  Financial Supporter
                </NavLink>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
              </>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-colors"
              style={{ color: 'var(--navbar-text)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--navbar-hover-bg)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: 'var(--navbar-text)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--navbar-hover-bg)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-2" style={{ borderTop: '1px solid var(--border-color)' }}>
            <NavLink 
              to="/" 
              className={mobileNavLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink 
              to="/donation-requests" 
              className={mobileNavLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Donation Requests
            </NavLink>
            <NavLink 
              to="/about" 
              className={mobileNavLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </NavLink>
            <NavLink 
              to="/blog" 
              className={mobileNavLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </NavLink>
            <NavLink 
              to="/contact" 
              className={mobileNavLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </NavLink>
            
            {user && (
              <>
                <NavLink 
                  to="/search-donors" 
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Search Donors
                </NavLink>
                <NavLink 
                  to="/donation" 
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Donation
                </NavLink>
                <NavLink 
                  to="/financial-donations" 
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Financial Supporter
                </NavLink>
                <NavLink 
                  to="/dashboard" 
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Dashboard
                </NavLink>
              </>
            )}

            {/* Mobile Auth Button */}
            <div className="pt-2">
              {user ? (
                <button 
                  onClick={() => {
                    handleLogOutUser();
                    setIsMobileMenuOpen(false);
                  }} 
                  className="btn-gradient w-full"
                >
                  Sign Out
                </button>
              ) : (
                <Link 
                  to="/login" 
                  className="btn-gradient block text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;


