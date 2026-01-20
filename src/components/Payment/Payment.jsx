import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router";
import useAxios from "../../Hooks/Axios/UseAxios/useAxios";
import { AuthContext } from "../../context/AuthContext";
import { Search, DollarSign, Users, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";

const Payment = () => {
  const axiosInstance = useAxios();
  const { user, loading: authLoading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [filteredDonations, setFilteredDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Search and Pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    if (!user?.email) return;

    const fetchDonations = async () => {
      try {
        const res = await axiosInstance.get("/donations", {
          params: {
            email: user.email,
            role: user.role || "", 
          },
        });

        setDonations(res.data);
        setFilteredDonations(res.data);
      } catch (err) {
        console.error("Failed to fetch donations", err);

        if (err.response?.status === 403) {
          setError("You have not made any financial donation yet.");
        } else {
          setError("Failed to load donation data.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, [user?.email]);

  // Search filter
  useEffect(() => {
    if (!searchTerm) {
      setFilteredDonations(donations);
      setCurrentPage(1);
      return;
    }

    const filtered = donations.filter(donation =>
      donation.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donation.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDonations(filtered);
    setCurrentPage(1);
  }, [searchTerm, donations]);

  // Calculate statistics
  const totalAmount = filteredDonations.reduce((sum, d) => sum + (d.amount || 0), 0);
  const totalDonors = new Set(filteredDonations.map(d => d.email)).size;
  const averageDonation = filteredDonations.length > 0 ? totalAmount / filteredDonations.length : 0;

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredDonations.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredDonations.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="section-container">
        <div className="card-consistent">
          <div className="card-consistent-body text-center py-12">
            <DollarSign className="mx-auto mb-4" style={{ color: 'var(--text-secondary)' }} size={64} />
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Donations Yet</h3>
            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>{error}</p>
            <button 
              onClick={() => navigate('/donation')}
              className="btn-gradient"
            >
              Make Your First Donation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-container">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          💰 Financial Supporters
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Thank you to all our generous donors who support our mission
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="rounded-xl shadow-lg overflow-hidden bg-gradient-to-br from-emerald-500 to-emerald-700">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-sm mb-1 font-medium">Total Raised</p>
                <h3 className="text-white text-4xl font-bold">${totalAmount.toFixed(2)}</h3>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <DollarSign size={32} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow-lg overflow-hidden bg-gradient-to-br from-purple-500 to-purple-700">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-sm mb-1 font-medium">Total Donors</p>
                <h3 className="text-white text-4xl font-bold">{totalDonors}</h3>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <Users size={32} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow-lg overflow-hidden bg-gradient-to-br from-rose-500 to-rose-700">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-sm mb-1 font-medium">Average Donation</p>
                <h3 className="text-white text-4xl font-bold">${averageDonation.toFixed(2)}</h3>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <TrendingUp size={32} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card-consistent mb-6">
        <div className="card-consistent-body">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} size={20} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input w-full"
              style={{ paddingLeft: '3.5rem' }}
            />
          </div>
          <div className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
            Showing {currentItems.length} of {filteredDonations.length} donations
          </div>
        </div>
      </div>

      {/* Donations Table */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-spacing-0">
              <thead>
                <tr className="bg-gradient-to-r from-purple-950 to-pink-900 text-white">
                  <th className="px-4 py-4 text-left font-semibold rounded-tl-xl rounded-bl-xl">#</th>
                  <th className="px-4 py-4 text-left font-semibold">Name</th>
                  <th className="px-4 py-4 text-left font-semibold">Email</th>
                  <th className="px-4 py-4 text-left font-semibold">Amount</th>
                  <th className="px-4 py-4 text-left font-semibold rounded-tr-xl rounded-br-xl">Date</th>
                </tr>
              </thead>

              <tbody>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-8" style={{ color: 'var(--text-secondary)' }}>
                      No donations found matching your search
                    </td>
                  </tr>
                ) : (
                  currentItems.map((donation, index) => (
                    <tr 
                      key={donation._id}
                      className="border-b transition-all hover:bg-purple-50 dark:hover:bg-purple-900/20 group"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <td className="px-4 py-3 group-hover:rounded-l-lg" style={{ color: 'var(--text-primary)' }}>
                        {indexOfFirstItem + index + 1}
                      </td>
                      <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>
                        {donation.name}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                        {donation.email}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block px-3 py-1 rounded-full font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-700">
                          ${donation.amount}
                        </span>
                      </td>
                      <td className="px-4 py-3 group-hover:rounded-r-lg" style={{ color: 'var(--text-secondary)' }}>
                        {new Date(donation.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination */}
      {filteredDonations.length > itemsPerPage && (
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

      {/* Thank You Message */}
      {filteredDonations.length > 0 && (
        <div className="rounded-xl shadow-lg overflow-hidden bg-gradient-to-r from-purple-600 to-rose-600 mt-8">
          <div className="text-center py-8 px-6">
            <h3 className="text-white text-2xl font-bold mb-2">Thank You! 🙏</h3>
            <p className="text-white">
              Your generous contributions help us save lives every day. Together, we're making a difference.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
