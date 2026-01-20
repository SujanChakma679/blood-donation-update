import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { Search, User, LogOut, X, Clock, TrendingUp, Droplet, MapPin, AlertCircle, Loader2 } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const Header = () => {
  const { user, logOutUser } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [liveResults, setLiveResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState("");
  const navigate = useNavigate();
  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  // Blood groups for quick filter
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Popular search suggestions
  const popularSearches = [
    "A+ Blood Group",
    "O+ Blood Group",
    "B+ Blood Group",
    "Dhaka",
    "Chittagong",
    "Urgent Request"
  ];

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing recent searches:', e);
      }
    }
  }, []);

  // Live search with debounce
  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      setIsSearching(true);
      
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }

      searchTimeoutRef.current = setTimeout(() => {
        fetchLiveResults(searchQuery);
      }, 300);
    } else {
      setLiveResults([]);
      setIsSearching(false);
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  // Fetch live search results
  const fetchLiveResults = async (query) => {
    try {
      const response = await axios.get(
        "https://blood-donation-server-omega-neon.vercel.app/donation-requests/all"
      );
      
      const allRequests = response.data;
      const searchLower = query.toLowerCase();
      
      // Filter results
      const filtered = allRequests
        .filter(req => 
          req.recipientName?.toLowerCase().includes(searchLower) ||
          req.district?.toLowerCase().includes(searchLower) ||
          req.upazila?.toLowerCase().includes(searchLower) ||
          req.bloodGroup?.toLowerCase().includes(searchLower) ||
          req.hospitalName?.toLowerCase().includes(searchLower)
        )
        .slice(0, 5);
      
      setLiveResults(filtered);
    } catch (error) {
      console.error("Live search error:", error);
      setLiveResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Highlight matching text
  const highlightMatch = (text, query) => {
    if (!text || !query) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, index) => 
      part.toLowerCase() === query.toLowerCase() ? 
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800 px-0.5 rounded">{part}</mark> : 
        part
    );
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setShowSearchSuggestions(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowSearchSuggestions(false);
        searchInputRef.current?.blur();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLogOut = () => {
    logOutUser()
      .then(() => {
        Swal.fire({
          title: "Signed Out!",
          text: "You have successfully signed out.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
        setShowDropdown(false);
      })
      .catch((error) => {
        Swal.fire({
          title: "Error!",
          text: error.message,
          icon: "error",
        });
      });
  };

  const saveRecentSearch = (query) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    let searches = [...recentSearches];
    searches = searches.filter(s => s.toLowerCase() !== trimmedQuery.toLowerCase());
    searches.unshift(trimmedQuery);
    searches = searches.slice(0, 5);
    
    setRecentSearches(searches);
    localStorage.setItem('recentSearches', JSON.stringify(searches));
  };

  const handleSearch = (e, query = null) => {
    if (e) e.preventDefault();
    
    const searchTerm = query || searchQuery;
    if (searchTerm.trim()) {
      saveRecentSearch(searchTerm);
      
      let searchUrl = `/donation-requests?search=${searchTerm}`;
      if (selectedBloodGroup) {
        searchUrl += `&bloodGroup=${selectedBloodGroup}`;
      }
      
      navigate(searchUrl);
      setSearchQuery("");
      setShowSearchSuggestions(false);
      setSelectedBloodGroup("");
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setLiveResults([]);
    searchInputRef.current?.focus();
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSearchSuggestions(true);
  };

  const handleSearchFocus = () => {
    setShowSearchSuggestions(true);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    handleSearch(null, suggestion);
  };

  const handleResultClick = (requestId) => {
    setShowSearchSuggestions(false);
    navigate(`/donation-requests/${requestId}`);
  };

  return (
    <header className="shadow-sm sticky top-0 z-50" style={{ backgroundColor: 'var(--header-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-8">
          
          {/* Logo */}
          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity flex-shrink-0">
            <img 
              src="https://i.ibb.co/SDtkTH3M/c6c574ea-835e-4cdf-8af0-f5540f90bc9e.jpg" 
              alt="Blood Donation Logo" 
              className="logo-image"
            />
          </Link>

          {/* Global Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative" ref={searchContainerRef}>
            <div className="relative">
              <Search 
                size={20} 
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={handleSearchInputChange}
                onFocus={handleSearchFocus}
                placeholder="Search by name, district, upazila, blood group..."
                className="form-input w-full transition-all"
                style={{ paddingLeft: '3rem', paddingRight: searchQuery ? '3rem' : '1rem' }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors z-10"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Search Suggestions Dropdown */}
            {showSearchSuggestions && (
              <div 
                className="absolute top-full left-0 right-0 mt-2 rounded-xl shadow-lg border overflow-hidden z-50 max-h-[500px] overflow-y-auto"
                style={{ 
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)'
                }}
              >
                {/* Quick Blood Group Filters */}
                <div className="p-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Droplet size={16} style={{ color: 'var(--text-secondary)' }} />
                    <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      Quick Filter by Blood Group
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {bloodGroups.map((bg) => (
                      <button
                        key={bg}
                        type="button"
                        onClick={() => setSelectedBloodGroup(selectedBloodGroup === bg ? "" : bg)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          selectedBloodGroup === bg
                            ? 'bg-red-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 hover:bg-red-100 dark:hover:bg-red-900'
                        }`}
                        style={selectedBloodGroup !== bg ? { color: 'var(--text-primary)' } : {}}
                      >
                        {bg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Search Results */}
                {searchQuery.trim().length >= 2 && (
                  <div className="p-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Search size={16} style={{ color: 'var(--text-secondary)' }} />
                        <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                          Live Results {liveResults.length > 0 && `(${liveResults.length})`}
                        </span>
                      </div>
                      {isSearching && <Loader2 size={16} className="animate-spin" style={{ color: 'var(--text-secondary)' }} />}
                    </div>
                    
                    {isSearching ? (
                      <div className="text-center py-4" style={{ color: 'var(--text-secondary)' }}>
                        <Loader2 size={24} className="animate-spin mx-auto mb-2" />
                        <p className="text-sm">Searching...</p>
                      </div>
                    ) : liveResults.length > 0 ? (
                      <div className="space-y-2">
                        {liveResults.map((result) => (
                          <button
                            key={result._id}
                            onClick={() => handleResultClick(result._id)}
                            className="w-full text-left p-3 rounded-lg transition-colors border"
                            style={{ 
                              borderColor: 'var(--border-color)',
                              backgroundColor: 'var(--bg-secondary)'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = 'rgb(243 232 255)';
                              if (document.documentElement.classList.contains('dark')) {
                                e.currentTarget.style.backgroundColor = 'rgb(88 28 135)';
                              }
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                            }}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <h4 className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                                  {highlightMatch(result.recipientName, searchQuery)}
                                </h4>
                                <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                  <span className="flex items-center gap-1">
                                    <Droplet size={14} />
                                    {highlightMatch(result.bloodGroup, searchQuery)}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin size={14} />
                                    {highlightMatch(result.district, searchQuery)}, {highlightMatch(result.upazila, searchQuery)}
                                  </span>
                                </div>
                                {result.hospitalName && (
                                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                                    {highlightMatch(result.hospitalName, searchQuery)}
                                  </p>
                                )}
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                result.donationStatus === 'pending' 
                                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                  : result.donationStatus === 'inprogress'
                                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                  : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              }`}>
                                {result.donationStatus}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4" style={{ color: 'var(--text-secondary)' }}>
                        <AlertCircle size={24} className="mx-auto mb-2" />
                        <p className="text-sm">No results found</p>
                        <p className="text-xs mt-1">Try different keywords</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="p-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock size={16} style={{ color: 'var(--text-secondary)' }} />
                        <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                          Recent Searches
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={clearRecentSearches}
                        className="text-xs hover:underline"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Clear
                      </button>
                    </div>
                    <div className="space-y-1">
                      {recentSearches.map((search, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleSuggestionClick(search)}
                          className="w-full text-left px-3 py-2 rounded-lg transition-colors text-sm"
                          style={{ color: 'var(--text-primary)' }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgb(243 232 255)';
                            if (document.documentElement.classList.contains('dark')) {
                              e.currentTarget.style.backgroundColor = 'rgb(88 28 135)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                          }}
                        >
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Popular Searches */}
                <div className="p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp size={16} style={{ color: 'var(--text-secondary)' }} />
                    <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      Popular Searches
                    </span>
                  </div>
                  <div className="space-y-1">
                    {popularSearches.map((search, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleSuggestionClick(search)}
                        className="w-full text-left px-3 py-2 rounded-lg transition-colors text-sm"
                        style={{ color: 'var(--text-primary)' }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgb(243 232 255)';
                          if (document.documentElement.classList.contains('dark')) {
                            e.currentTarget.style.backgroundColor = 'rgb(88 28 135)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search Tip */}
                <div className="px-3 py-2 text-xs border-t" style={{ 
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-secondary)'
                }}>
                  💡 Tip: Type at least 2 characters to see live results • Press Enter to search • Esc to close
                </div>
              </div>
            )}
          </form>

          {/* User Profile Dropdown */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                {user.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt={user.displayName || "User"} 
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-red-200"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <User size={20} className="text-red-600" />
                  </div>
                )}
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowDropdown(false)}
                  ></div>
                  <div 
                    className="absolute right-0 mt-2 w-56 rounded-xl shadow-lg border z-20 overflow-hidden"
                    style={{ 
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-color)'
                    }}
                  >
                    <div className="py-2">
                      {/* User Info with Photo */}
                      <div className="px-4 py-4 border-b text-center" style={{ borderColor: 'var(--border-color)' }}>
                        {user.photoURL ? (
                          <img 
                            src={user.photoURL} 
                            alt={user.displayName || "User"} 
                            className="w-16 h-16 rounded-full object-cover mx-auto mb-3 ring-2 ring-purple-200 dark:ring-purple-800"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold" style={{ background: 'linear-gradient(to bottom right, #a855f7, #f43f5e)' }}>
                            {user.displayName?.charAt(0)?.toUpperCase() || "U"}
                          </div>
                        )}
                        <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {user.displayName || "User"}
                        </p>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {user.email}
                        </p>
                      </div>

                      {/* Profile Link */}
                      <Link
                        to="/dashboard/profile"
                        onClick={() => setShowDropdown(false)}
                        className="flex items-center gap-3 px-4 py-3 transition-colors rounded-lg mx-2 my-1"
                        style={{ color: 'var(--text-primary)' }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(168, 85, 247, 0.1)';
                          e.currentTarget.style.color = 'rgb(147, 51, 234)';
                          if (document.documentElement.classList.contains('dark')) {
                            e.currentTarget.style.backgroundColor = 'rgba(168, 85, 247, 0.2)';
                            e.currentTarget.style.color = 'rgb(216, 180, 254)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = 'var(--text-primary)';
                        }}
                      >
                        <User size={18} />
                        <span>My Profile</span>
                      </Link>

                      {/* Dashboard Link */}
                      <Link
                        to="/dashboard"
                        onClick={() => setShowDropdown(false)}
                        className="flex items-center gap-3 px-4 py-3 transition-colors rounded-lg mx-2 my-1"
                        style={{ color: 'var(--text-primary)' }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(168, 85, 247, 0.1)';
                          e.currentTarget.style.color = 'rgb(147, 51, 234)';
                          if (document.documentElement.classList.contains('dark')) {
                            e.currentTarget.style.backgroundColor = 'rgba(168, 85, 247, 0.2)';
                            e.currentTarget.style.color = 'rgb(216, 180, 254)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = 'var(--text-primary)';
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="3" width="7" height="7"></rect>
                          <rect x="14" y="3" width="7" height="7"></rect>
                          <rect x="14" y="14" width="7" height="7"></rect>
                          <rect x="3" y="14" width="7" height="7"></rect>
                        </svg>
                        <span>Dashboard</span>
                      </Link>

                      <hr className="my-2" style={{ borderColor: 'var(--border-color)' }} />

                      {/* Logout Button */}
                      <button
                        onClick={handleLogOut}
                        className="flex items-center gap-3 px-4 py-3 transition-colors w-full text-left rounded-lg mx-2 my-1"
                        style={{ color: '#dc2626' }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgb(254 226 226)';
                          if (document.documentElement.classList.contains('dark')) {
                            e.currentTarget.style.backgroundColor = 'rgb(127 29 29)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        <LogOut size={18} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-gradient">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
