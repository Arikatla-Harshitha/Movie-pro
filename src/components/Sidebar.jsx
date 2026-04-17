import React from 'react';

export default function Sidebar() {
  return (
    <div className="sidebar">
        <div className="logo">
            <i className="fa-solid fa-satellite-dish"></i>
            <span>VenueSync</span>
        </div>
        <nav className="nav-menu">
            <a href="#" className="nav-item active"><i className="fa-solid fa-border-all"></i> Dashboard</a>
            <a href="#" className="nav-item"><i className="fa-solid fa-map-location-dot"></i> Live Map</a>
            <a href="#" className="nav-item"><i className="fa-solid fa-burger"></i> Amenities</a>
            <a href="#" className="nav-item"><i className="fa-solid fa-calendar-days"></i> Schedule</a>
            <a href="#" className="nav-item"><i className="fa-solid fa-gear"></i> Settings</a>
        </nav>
        
        <div className="my-event-card">
            <h4>Next Up <i className="fa-solid fa-clock"></i></h4>
            <h3>World Cup Finals</h3>
            <p>Gate 4, Sector B</p>
            <div className="event-timer">Starts in 45m</div>
        </div>
    </div>
  );
}
