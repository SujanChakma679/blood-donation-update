import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router";
import Swal from "sweetalert2";
import { Eye, Edit, Trash2, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

const AllBloodDonationRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    axios
      .get("https://blood-donation-server-omega-neon.vercel.app/donation-requests/all")
      .then((res) => {
        setRequests(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // ✅ PAGINATION CALCULATION
  const totalPages = Math.ceil(requests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRequests = requests.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const updateStatus = async (id, status) => {
    await axios.patch(
      `https://blood-donation-server-omega-neon.vercel.app/donation-requests/status/${id}`,
      { status }
    );

    setRequests((prev) =>
      prev.map((r) =>
        r._id === id ? { ...r, donationStatus: status } : r
      )
    );
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete request?",
      icon: "warning",
      showCancelButton: true,
    }).then(async (res) => {
      if (res.isConfirmed) {
        await axios.delete(
          `https://blood-donation-server-omega-neon.vercel.app/donation-requests/${id}`
        );
        setRequests((prev) => prev.filter((r) => r._id !== id));
        Swal.fire("Deleted!", "Request removed", "success");
      }
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900 mx-auto mb-4"></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          All Blood Donation Requests
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage all donation requests from the platform
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-consistent">
          <div className="card-consistent-body text-center">
            <p className="text-3xl font-bold text-purple-600">{requests.length}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total Requests</p>
          </div>
        </div>
        <div className="card-consistent">
          <div className="card-consistent-body text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {requests.filter(r => r.donationStatus === "pending").length}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Pending</p>
          </div>
        </div>
        <div className="card-consistent">
          <div className="card-consistent-body text-center">
            <p className="text-3xl font-bold text-blue-600">
              {requests.filter(r => r.donationStatus === "inprogress").length}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>In Progress</p>
          </div>
        </div>
        <div className="card-consistent">
          <div className="card-consistent-body text-center">
            <p className="text-3xl font-bold text-green-600">
              {requests.filter(r => r.donationStatus === "done").length}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Completed</p>
          </div>
        </div>
      </div>

      {/* Requests Table */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-purple-900 text-white">
                  <th className="px-4 py-3 text-left rounded-tl-xl">#</th>
                  <th className="px-4 py-3 text-left">Recipient</th>
                  <th className="px-4 py-3 text-left">Location</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Time</th>
                  <th className="px-4 py-3 text-left">Blood</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left rounded-tr-xl">Actions</th>
                </tr>
              </thead>

              <tbody>
                {currentRequests.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-8" style={{ color: 'var(--text-secondary)' }}>
                      No donation requests found
                    </td>
                  </tr>
                ) : (
                  currentRequests.map((req, index) => (
                    <tr 
                      key={req._id}
                      className="border-b hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>
                        {startIndex + index + 1}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>
                        {req.recipientName}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                        {req.district}, {req.upazila}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                        {req.donationDate}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                        {req.donationTime}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-purple-900 text-white px-3 py-1 rounded-3xl text-sm font-semibold">
                          {req.bloodGroup || "N/A"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium capitalize ${
                          req.donationStatus === "pending"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            : req.donationStatus === "inprogress"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            : req.donationStatus === "done"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }`}>
                          {req.donationStatus}
                        </span>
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
                                  e.currentTarget.style.backgroundColor = 'rgb(243 232 255)';
                                  e.currentTarget.style.color = 'rgb(88 28 135)';
                                  if (document.documentElement.classList.contains('dark')) {
                                    e.currentTarget.style.backgroundColor = 'rgb(31 41 55)';
                                    e.currentTarget.style.color = 'rgb(229 231 235)';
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
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ✅ PAGINATION UI */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <button
            className="px-4 py-2 rounded-lg font-medium transition flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ 
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)'
            }}
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            onMouseEnter={(e) => {
              if (currentPage !== 1) {
                e.currentTarget.style.backgroundColor = 'rgb(243 232 255)';
                if (document.documentElement.classList.contains('dark')) {
                  e.currentTarget.style.backgroundColor = 'rgb(31 41 55)';
                }
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-card)';
            }}
          >
            <ChevronLeft size={16} />
            Prev
          </button>

          {[...Array(totalPages).keys()].map((page) => (
            <button
              key={page}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                currentPage === page + 1
                  ? "bg-gradient-to-r from-purple-950 to-pink-900 text-white"
                  : ""
              }`}
              style={currentPage !== page + 1 ? { 
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)'
              } : {}}
              onClick={() => setCurrentPage(page + 1)}
              onMouseEnter={(e) => {
                if (currentPage !== page + 1) {
                  e.currentTarget.style.backgroundColor = 'rgb(243 232 255)';
                  if (document.documentElement.classList.contains('dark')) {
                    e.currentTarget.style.backgroundColor = 'rgb(31 41 55)';
                  }
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== page + 1) {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                }
              }}
            >
              {page + 1}
            </button>
          ))}

          <button
            className="px-4 py-2 rounded-lg font-medium transition flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ 
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)'
            }}
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            onMouseEnter={(e) => {
              if (currentPage !== totalPages) {
                e.currentTarget.style.backgroundColor = 'rgb(243 232 255)';
                if (document.documentElement.classList.contains('dark')) {
                  e.currentTarget.style.backgroundColor = 'rgb(31 41 55)';
                }
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-card)';
            }}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AllBloodDonationRequests;
