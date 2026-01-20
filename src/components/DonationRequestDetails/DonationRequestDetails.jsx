import React, { useContext, useEffect, useState } from "react";
import { useParams, NavLink } from "react-router";
import Swal from "sweetalert2";

import { AuthContext } from "../../context/AuthContext";
import AxiosSecure from "../../Hooks/Axios/AxiosSecure";


const DonationRequestDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);



  // Fetch request details
  useEffect(() => {
    AxiosSecure.get(`/donation-requests/${id}`)
      .then((res) => {
        setRequest(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  // Donate handler
  const handleConfirmDonate = async () => {
    try {
      const donateInfo = {
        donorName: user?.displayName,
        donorEmail: user?.email,
        donationStatus: "inprogress",
      };

      const res = await AxiosSecure.patch(
        `/donation-requests/${id}/donate`,
        donateInfo
      );

      if (res.data.modifiedCount > 0) {
        setRequest((prev) => ({
          ...prev,
          ...donateInfo,
        }));
        setOpenModal(false);
        Swal.fire("Success", "Donation confirmed!", "success");
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="spinner"></div>
    </div>
  );
  
  if (!request) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Request not found</p>
        <NavLink to="/donation-requests" className="btn-gradient px-6 py-3">
          Back to Requests
        </NavLink>
      </div>
    </div>
  );

  return (
    <div className="section-container">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Blood Donation Request Details
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Review the details and confirm your donation
          </p>
        </div>

        {/* Main Card */}
        <div className="card-consistent shadow-xl">
          <div className="card-consistent-body p-8">
            
            {/* Blood Group Badge */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
              <div>
                <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Blood Type Needed</p>
                <span className="inline-flex items-center justify-center px-6 py-3 rounded-3xl font-bold text-white text-2xl bg-purple-900 shadow-lg">
                  {request.bloodGroup}
                </span>
              </div>
              <div>
                <span className={`inline-block px-4 py-2 rounded-full font-semibold text-sm ${
                  request.donationStatus === 'pending' 
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                    : request.donationStatus === 'inprogress'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                    : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                }`}>
                  {request.donationStatus.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              
              {/* Recipient Information */}
              <div>
                <h3 className="text-lg font-bold mb-4 uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>
                  Recipient Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                      Name
                    </label>
                    <p className="text-lg font-medium" style={{ color: 'var(--text-primary)' }}>
                      {request.recipientName}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                      Hospital
                    </label>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {request.hospitalName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Location & Schedule */}
              <div>
                <h3 className="text-lg font-bold mb-4 uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>
                  Location & Schedule
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                      Location
                    </label>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {request.upazila}, {request.district}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                      Date & Time
                    </label>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {request.donationDate} at {request.donationTime}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Donor Information (if in progress) */}
            {request.donationStatus === "inprogress" && (
              <div className="p-6 rounded-lg mb-8" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <h3 className="text-lg font-bold mb-4 uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>
                  Donor Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                      Donor Name
                    </label>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {request.donorName}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                      Donor Email
                    </label>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {request.donorEmail}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
              {request.donationStatus === "pending" && (
                <button
                  className="btn-gradient px-8 py-3 text-lg font-semibold"
                  onClick={() => setOpenModal(true)}
                >
                  Confirm Donation
                </button>
              )}

              <NavLink 
                to="/donation-requests" 
                className="px-8 py-3 rounded-lg border-2 font-semibold text-center transition-all hover:border-purple-600"
                style={{ 
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-card)'
                }}
              >
                Back to Requests
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card-consistent max-w-md w-full shadow-2xl">
            <div className="card-consistent-body p-8">
              <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                Confirm Donation
              </h3>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={user?.displayName || ""}
                    className="form-input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Your Email
                  </label>
                  <input
                    type="email"
                    readOnly
                    value={user?.email || ""}
                    className="form-input w-full"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleConfirmDonate}
                  className="btn-gradient flex-1 py-3 font-semibold"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setOpenModal(false)}
                  className="flex-1 py-3 rounded-lg border-2 font-semibold transition-all hover:border-purple-600"
                  style={{ 
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--bg-card)'
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationRequestDetails;
