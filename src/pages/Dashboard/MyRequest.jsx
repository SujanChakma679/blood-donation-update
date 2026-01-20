import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";
import { Eye, Edit, Trash2, CheckCircle, Filter } from "lucide-react";


const MyDonationRequests = () => {
  const { user } = useContext(AuthContext);

  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    if (!user?.email) return;

    axios
      .get("https://blood-donation-server-omega-neon.vercel.app/donation-requests", {
        params: { email: user.email },
      })
      .then((res) => setRequests(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  /* ================= FILTER ================= */
  const filteredRequests = filter
    ? requests.filter((r) => r.donationStatus === filter)
    : requests;

  /* ================= PAGINATION ================= */
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginated = filteredRequests.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

  /* ================= DELETE ================= */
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
        setRequests((prev) => prev.filter((r) => r._id !== id));
        Swal.fire("Deleted!", "Request removed", "success");
      }
    });
  };

  /* ================= STATUS UPDATE ================= */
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          My Donation Requests
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage all your blood donation requests
        </p>
      </div>

      {/* Filter */}
      <div className="card-consistent">
        <div className="card-consistent-body">
          <div className="flex items-center gap-3">
            <Filter size={20} style={{ color: 'var(--text-secondary)' }} />
            <label className="font-medium" style={{ color: 'var(--text-primary)' }}>Filter by Status:</label>
            <select
              className="px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500"
              style={{ 
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                borderColor: 'var(--border-color)'
              }}
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
              <option value="canceled">Canceled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card-consistent">
        <div className="card-consistent-body">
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
                {paginated.map((req, index) => (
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
                      {req.donationDate} <br />
                      <span className="text-sm">{req.donationTime}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block bg-purple-900 text-white px-3 py-1 rounded-3xl text-sm font-semibold">
                        {req.bloodGroup}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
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

                    {/* Donor Info */}
                    <td className="px-4 py-3">
                      {req.donationStatus === "inprogress" ? (
                        <div>
                          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {req.donorName}
                          </p>
                          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                            {req.donorEmail}
                          </p>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--text-secondary)' }}>—</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex gap-2 flex-wrap">
                        {/* View always */}
                        <NavLink
                          to={`/dashboard/request/${req._id}`}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                        >
                          <Eye size={14} />
                          View
                        </NavLink>

                        {/* Pending → Edit & Delete */}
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

                        {/* Inprogress → Done & Cancel */}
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
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {[...Array(totalPages).keys()].map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num + 1)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                currentPage === num + 1
                  ? "bg-gradient-to-r from-purple-950 to-pink-900 text-white"
                  : "hover:bg-purple-100 dark:hover:bg-purple-900/30"
              }`}
              style={currentPage !== num + 1 ? { 
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)'
              } : {}}
            >
              {num + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyDonationRequests;
