import React from 'react';
import './Business.css';

const Business = ({ business }) => {
  return (
    <div className="Business">
      <div className="image-container">
        <img src={business.imageSrc} alt={business.name} />
      </div>
      <div className="Business-info">
        <div className="Business-header">
          <h2>{business.name}</h2>
        </div>
        <div className="Business-details">
          <div className="Business-address">
            <p>{business.address}</p>
            <p>{business.city}, {business.state} {business.zipcode}</p>
          </div>
          <div className="Business-reviews">
            <h3>{business.category}</h3>
            <div className="Business-rating">
              <span className="rating">{business.rating}</span>
              <span className="review-count">{business.reviewCount} Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Business;
