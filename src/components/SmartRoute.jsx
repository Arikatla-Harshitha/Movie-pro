import React from 'react';

export default function SmartRoute() {
  return (
    <section className="routing-section glass-card">
         <div className="card-header">
            <h3>Smart Crowd Navigation</h3>
            <p>Avoid congestion by following optimized routes.</p>
         </div>
         <div className="route-container">
             <div className="route-step complete">
                 <div className="step-icon"><i className="fa-solid fa-location-dot"></i></div>
                 <div className="step-details">
                     <h4>Current Location</h4>
                     <p>Seat 42A, Sector B</p>
                 </div>
             </div>
             <div className="route-line active-line"></div>
             <div className="route-step active">
                 <div className="step-icon pulsing"><i className="fa-solid fa-arrow-turn-right"></i></div>
                 <div className="step-details">
                     <h4>Take Concourse C</h4>
                     <p>Lowest crowd density. 2 min walk.</p>
                 </div>
             </div>
             <div className="route-line"></div>
             <div className="route-step">
                 <div className="step-icon"><i className="fa-solid fa-burger"></i></div>
                 <div className="step-details">
                     <h4>Burger Express</h4>
                     <p>Wait time ~3 mins upon arrival.</p>
                 </div>
             </div>
         </div>
    </section>
  );
}
