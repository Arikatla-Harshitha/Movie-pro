import React, { useEffect, useState } from 'react';

export default function Heatmap() {
  const [spots, setSpots] = useState([]);

  useEffect(() => {
    // Generate hotspot clusters mimicking stadium crowd density
    const generateHeatmap = () => {
      const newSpots = [];
      for (let i = 0; i < 15; i++) {
        const top = Math.floor(Math.random() * 80) + 10;
        const left = Math.floor(Math.random() * 80) + 10;
        const size = Math.floor(Math.random() * 80) + 40;
        const type = Math.random();
        
        let background;
        if (type > 0.8) background = 'rgba(255, 51, 102, 0.7)'; // Red
        else if (type > 0.4) background = 'rgba(255, 192, 51, 0.6)'; // Yellow
        else background = 'rgba(0, 255, 148, 0.5)'; // Green

        newSpots.push({
          id: i,
          style: {
            top: `${top}%`,
            left: `${left}%`,
            width: `${size}px`,
            height: `${size}px`,
            background,
            animationDelay: `${Math.random() * 2}s`
          }
        });
      }
      setSpots(newSpots);
    };

    generateHeatmap();
    const interval = setInterval(() => {
        if (Math.random() > 0.7) generateHeatmap();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card heatmap-section">
        <div className="card-header">
            <h3>Live Venue Heatmap</h3>
            <div className="controls">
                <button className="active">Full</button>
                <button>Level 1</button>
                <button>Level 2</button>
            </div>
        </div>
        <div className="heatmap-container">
            <div className="venue-layout">
                {spots.map(spot => (
                  <div key={spot.id} className="hotspot" style={spot.style}></div>
                ))}
            </div>
        </div>
    </div>
  );
}
