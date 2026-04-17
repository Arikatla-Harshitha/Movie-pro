import React from 'react';

export default function WaitTimes({ amenities }) {
  // Sort by lowest wait times
  const sorted = [...amenities].sort((a, b) => a.wait - b.wait);

  const getBadgeClass = (wait) => {
      if (wait <= 5) return 'badge-low';
      if (wait <= 15) return 'badge-med';
      return 'badge-high';
  };

  return (
    <div className="glass-card waits-section">
        <div className="card-header">
            <h3>Live Wait Times</h3>
            <a href="#" className="view-all">View Map</a>
        </div>
        <div className="waits-list">
            {sorted.map(item => (
                <div key={item.id} className="wait-item">
                    <div className="wait-details">
                        <div className="item-icon">
                            <i className={`fa-solid ${item.icon}`}></i>
                        </div>
                        <div className="item-text">
                            <h4>{item.name}</h4>
                            <p>{item.distance} away</p>
                        </div>
                    </div>
                    <div className={`wait-badge ${getBadgeClass(item.wait)}`}>
                        {item.wait} min
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
}
