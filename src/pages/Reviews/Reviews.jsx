import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Star, ArrowLeft, Filter } from 'lucide-react';
import StarRating from '../../components/StarRating/StarRating';
import axios from 'axios';

const Reviews = () => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterRating, setFilterRating] = useState('all');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      // TODO: Replace with your actual API endpoint
      const response = await axios.get('https://blood-donation-server-omega-neon.vercel.app/reviews');
      setReviews(response.data.reviews || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      // For now, show empty array if API not ready
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredReviews = filterRating === 'all' 
    ? reviews 
    : reviews.filter(review => review.rating === parseInt(filterRating));

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-purple-600 to-rose-600">
        <div className="section-container">
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white mb-6 hover:gap-3 transition-all"
          >
            <ArrowLeft size={20} />
            Back to Home
          </button>
          
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Community Reviews
            </h1>
            <p className="text-xl">
              See what our donors and recipients have to say
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-container">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            All Reviews ({filteredReviews.length})
          </h2>
          
          <div className="flex items-center gap-3">
            <Filter size={20} style={{ color: 'var(--text-secondary)' }} />
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              className="form-input"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>

        {/* Reviews Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="spinner mx-auto mb-4"></div>
            <p style={{ color: 'var(--text-secondary)' }}>Loading reviews...</p>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="text-center py-12">
            <Star className="mx-auto mb-4" style={{ color: 'var(--text-secondary)' }} size={64} />
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              No Reviews Yet
            </h3>
            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
              Be the first to share your experience!
            </p>
            <button 
              onClick={() => navigate('/#share-experience')}
              className="btn-gradient"
            >
              Leave a Review
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <div key={review._id} className="card-consistent">
                <div className="card-consistent-body">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                        {review.name}
                      </h3>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {new Date(review.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <StarRating rating={review.rating} readonly size={20} />
                  </div>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    {review.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Reviews;
