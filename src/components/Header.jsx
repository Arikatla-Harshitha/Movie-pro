import React from 'react';

export default function Header() {
  return (
    <header className="top-header">
        <div className="search-bar">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input type="text" placeholder="Search for restrooms, food courts..." />
        </div>
        <div className="user-profile">
            <div className="status-indicator live-status">
                <span className="pulsing-dot"></span> Live Sync Active
            </div>
            <div className="avatar">
                <img src="https://i.pravatar.cc/150?img=32" alt="User Avatar" />
            </div>
        </div>
    </header>
  );
}
