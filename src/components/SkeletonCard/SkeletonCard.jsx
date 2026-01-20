import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="card-consistent-body">
        <div className="skeleton-title w-3/4"></div>
        <div className="skeleton-text w-full"></div>
        <div className="skeleton-text w-5/6"></div>
        <div className="skeleton-text w-4/6"></div>
        <div className="mt-4">
          <div className="skeleton-text w-1/2 h-10"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
