import React from 'react';

export default function MetricsPanel({ occupancy, avgWait }) {
  const isWaitGood = avgWait < 10;

  return (
    <section className="overview-cards">
        <div className="glass-card stat-card">
            <div className="stat-icon" style={{ background: 'rgba(98, 54, 255, 0.2)', color: '#6236FF' }}>
                <i className="fa-solid fa-users-viewfinder"></i>
            </div>
            <div className="stat-info">
                <p>Total Occupancy</p>
                <h2>{occupancy.toLocaleString()} <span className="trend up"><i className="fa-solid fa-arrow-up"></i> Live</span></h2>
                <div className="progress-bar"><div className="progress" style={{ width: '85%', background: 'var(--gradient-primary)' }}></div></div>
            </div>
        </div>

        <div className="glass-card stat-card glow-card">
            <div className="stat-icon" style={{ background: 'rgba(0, 255, 148, 0.2)', color: '#00FF94' }}>
                <i className="fa-solid fa-lightbulb"></i>
            </div>
            <div className="stat-info">
                <p>Smart Suggestion</p>
                <h2 style={{ fontSize: '1.2rem', marginTop: '5px' }}>Restroom Break Now</h2>
                <p className="suggestion-text">Washroom near Gate 2 is only 15% occupied. Best time to go!</p>
            </div>
        </div>

        <div className="glass-card stat-card">
            <div className="stat-icon" style={{ background: 'rgba(255, 51, 102, 0.2)', color: '#FF3366' }}>
                <i className="fa-solid fa-hourglass-half"></i>
            </div>
            <div className="stat-info">
                <p>Avg Wait Time</p>
                <h2>{avgWait} mins 
                  <span className={`trend ${isWaitGood ? 'up' : 'down'}`}>
                    <i className={`fa-solid fa-arrow-${isWaitGood ? 'down' : 'up'}`}></i>
                  </span>
                </h2>
                <p className="suggestion-text">Across all amenities.</p>
            </div>
        </div>
    </section>
  );
}
