import { useEffect, useState, useContext, useMemo } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { Search, Filter, SortAsc, ChevronLeft, ChevronRight } from "lucide-react";
import SkeletonCard from "../SkeletonCard/SkeletonCard";

const DonationRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Filter & Search States
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBloodGroup, setFilterBloodGroup] = useState("");
  const [filterDistrict, setFilterDistrict] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetch("https://blood-donation-server-omega-neon.vercel.app/donation-requests/pending")
      .then((res) => res.json())
      .then((data) => {
        const dataArray = Array.isArray(data) ? data : [];
        setRequests(dataArray);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Apply Filters using useMemo to avoid cascading renders
  const filteredRequests = useMemo(() => {
    let result = [...requests];

    // Search by recipient name or location
    if (searchTerm) {
      result = result.filter(req =>
        req.recipientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.district?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.upazila?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by blood group
    if (filterBloodGroup) {
      result = result.filter(req => req.bloodGroup === filterBloodGroup);
    }

    // Filter by district
    if (filterDistrict) {
      result = result.filter(req => req.district === filterDistrict);
    }

    // Sorting
    if (sortBy === "date-desc") {
      result.sort((a, b) => new Date(b.donationDate) - new Date(a.donationDate));
    } else if (sortBy === "date-asc") {
      result.sort((a, b) => new Date(a.donationDate) - new Date(b.donationDate));
    } else if (sortBy === "name") {
      result.sort((a, b) => a.recipientName?.localeCompare(b.recipientName));
    }

    return result;
  }, [requests, searchTerm, filterBloodGroup, filterDistrict, sortBy]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterBloodGroup, filterDistrict, sortBy]);

  // Get unique districts for filter
  const uniqueDistricts = useMemo(() => 
    [...new Set(requests.map(req => req.district))].filter(Boolean),
    [requests]
  );

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRequests.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

  const handleView = (id) => {
    if (!user) {
      navigate("/login", {
        state: { from: `/donation-requests/${id}` },
      });
    } else {
      navigate(`/donation-requests/${id}`);
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="section-container">
      <h1 className="section-title">🩸 Blood Donation Requests</h1>
      <p className="section-subtitle">
        Find and respond to urgent blood donation requests in your area
      </p>

      {/* ========================================
          SEARCH & FILTER BAR
          ======================================== */}
      <div className="card-consistent mb-8">
        <div className="card-consistent-body">
          <div className="space-y-4">
            {/* Search Bar */}
            <div>
              <label className="form-label mb-2">Search Requests</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-base-content/50" size={20} />
                <input
                  type="text"
                  placeholder="Search by recipient name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input w-full"
                  style={{ paddingLeft: '3.5rem' }}
                />
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Blood Group Filter */}
              <div>
                <label className="form-label flex items-center gap-2 mb-2">
                  <Filter size={16} className="text-rose-600" />
                  Blood Group
                </label>
                <select
                  value={filterBloodGroup}
                  onChange={(e) => setFilterBloodGroup(e.target.value)}
                  className="form-input w-full"
                >
                  <option value="">All Blood Groups</option>
                  <option value="A+">A+ (A Positive)</option>
                  <option value="A-">A- (A Negative)</option>
                  <option value="B+">B+ (B Positive)</option>
                  <option value="B-">B- (B Negative)</option>
                  <option value="AB+">AB+ (AB Positive)</option>
                  <option value="AB-">AB- (AB Negative)</option>
                  <option value="O+">O+ (O Positive)</option>
                  <option value="O-">O- (O Negative)</option>
                </select>
              </div>

              {/* District Filter */}
              <div>
                <label className="form-label flex items-center gap-2 mb-2">
                  <Filter size={16} className="text-purple-600" />
                  District
                </label>
                <select
                  value={filterDistrict}
                  onChange={(e) => setFilterDistrict(e.target.value)}
                  className="form-input w-full"
                >
                  <option value="">All Districts</option>
                  {uniqueDistricts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label className="form-label flex items-center gap-2 mb-2">
                  <SortAsc size={16} className="text-emerald-600" />
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-input w-full"
                >
                  <option value="date-desc">📅 Newest First</option>
                  <option value="date-asc">📅 Oldest First</option>
                  <option value="name">🔤 Name (A-Z)</option>
                </select>
              </div>
            </div>

            {/* Results Count & Clear Filters */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Showing <span className="font-bold text-rose-600">{currentItems.length}</span> of <span className="font-bold">{filteredRequests.length}</span> requests
              </div>
              {(searchTerm || filterBloodGroup || filterDistrict || sortBy !== "date-desc") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setFilterBloodGroup("");
                    setFilterDistrict("");
                    setSortBy("date-desc");
                  }}
                  className="px-4 py-2 rounded-lg border-2 border-red-500 text-red-600 dark:text-red-400 font-medium transition-all hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          LOADING STATE
          ======================================== */}
      {loading && (
        <div className="card-grid">
          {[...Array(8)].map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      )}

      {/* ========================================
          DONATION REQUESTS TABLE
          ======================================== */}
      {!loading && currentItems.length > 0 && (
        <div className="card-consistent">
          <div className="card-consistent-body">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border-spacing-0">
                <thead>
                  <tr className="bg-gradient-to-r from-purple-950 to-pink-900 text-white">
                    <th className="px-6 py-4 text-left font-semibold rounded-tl-xl rounded-bl-xl">Blood</th>
                    <th className="px-6 py-4 text-left font-semibold">Recipient Name</th>
                    <th className="px-6 py-4 text-left font-semibold">Hospital</th>
                    <th className="px-6 py-4 text-left font-semibold">Location</th>
                    <th className="px-6 py-4 text-left font-semibold">Date</th>
                    <th className="px-6 py-4 text-left font-semibold">Time</th>
                    <th className="px-6 py-4 text-center font-semibold rounded-tr-xl rounded-br-xl">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {currentItems.map((req, index) => (
                    <tr 
                      key={req._id}
                      className="border-b transition-all hover:bg-purple-50 dark:hover:bg-purple-900/20"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center justify-center px-4 py-2 rounded-3xl font-bold text-white text-base bg-purple-900 shadow-sm">
                          {req.bloodGroup || "N/A"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {req.recipientName}
                        </p>
                      </td>
                      <td className="px-6 py-4" style={{ color: 'var(--text-secondary)' }}>
                        {req.hospitalName || "Not specified"}
                      </td>
                      <td className="px-6 py-4" style={{ color: 'var(--text-secondary)' }}>
                        <div>
                          <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{req.upazila}</p>
                          <p className="text-sm">{req.district}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4" style={{ color: 'var(--text-secondary)' }}>
                        {req.donationDate}
                      </td>
                      <td className="px-6 py-4" style={{ color: 'var(--text-secondary)' }}>
                        {req.donationTime}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleView(req._id)}
                          className="px-4 py-2 rounded-lg font-medium transition-all bg-gradient-to-r from-purple-950 to-pink-900 text-white hover:shadow-lg"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          NO RESULTS
          ======================================== */}
      {!loading && currentItems.length === 0 && (
        <div className="card-consistent">
          <div className="card-consistent-body text-center py-16">
            <div className="text-8xl mb-6">🔍</div>
            <h3 className="text-3xl font-bold mb-3">No Requests Found</h3>
            <p className="text-base-content/70 mb-8 text-lg">
              {searchTerm || filterBloodGroup || filterDistrict 
                ? "Try adjusting your filters or search terms" 
                : "No donation requests available at the moment"}
            </p>
            {(searchTerm || filterBloodGroup || filterDistrict) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setFilterBloodGroup("");
                  setFilterDistrict("");
                  setSortBy("date-desc");
                }}
                className="btn-gradient px-8 py-3"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* ========================================
          PAGINATION
          ======================================== */}
      {!loading && filteredRequests.length > itemsPerPage && (
        <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg border-2 font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:border-purple-600"
            style={{ 
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-card)'
            }}
          >
            <ChevronLeft size={16} className="inline" />
            Previous
          </button>

          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1;
              // Show first, last, current, and adjacent pages
              if (
                pageNumber === 1 ||
                pageNumber === totalPages ||
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNumber}
                    onClick={() => handlePageChange(pageNumber)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      currentPage === pageNumber
                        ? "bg-gradient-to-r from-purple-950 to-pink-900 text-white"
                        : "border-2 hover:border-purple-600"
                    }`}
                    style={currentPage !== pageNumber ? { 
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                      backgroundColor: 'var(--bg-card)'
                    } : {}}
                  >
                    {pageNumber}
                  </button>
                );
              } else if (
                pageNumber === currentPage - 2 ||
                pageNumber === currentPage + 2
              ) {
                return <span key={pageNumber} className="px-2" style={{ color: 'var(--text-secondary)' }}>...</span>;
              }
              return null;
            })}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg border-2 font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:border-purple-600"
            style={{ 
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-card)'
            }}
          >
            Next
            <ChevronRight size={16} className="inline" />
          </button>
        </div>
      )}
    </div>
  );
};

export default DonationRequests;
