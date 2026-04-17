import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricsPanel from './components/MetricsPanel';
import Heatmap from './components/Heatmap';
import WaitTimes from './components/WaitTimes';
import SmartRoute from './components/SmartRoute';

const INITIAL_AMENITIES = [
  { id: 1, name: 'Main Concourse Washroom', type: 'washroom', icon: 'fa-restroom', wait: 2, distance: '100m' },
  { id: 2, name: 'Burger Express (Gate 4)', type: 'food', icon: 'fa-burger', wait: 15, distance: '250m' },
  { id: 3, name: 'Beer & Snacks (Level 2)', type: 'food', icon: 'fa-beer-mug-empty', wait: 8, distance: '80m' },
  { id: 4, name: 'East Wing Washroom', type: 'washroom', icon: 'fa-restroom', wait: 25, distance: '300m' },
  { id: 5, name: 'Merchandise Kiosk', type: 'shop', icon: 'fa-shirt', wait: 5, distance: '150m' },
];

function App() {
  const [amenities, setAmenities] = useState(INITIAL_AMENITIES);
  const [occupancy, setOccupancy] = useState(68432);
  const [notifications, setNotifications] = useState([]);

  // Simulation Interval
  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate waits
      setAmenities(prev => prev.map(item => {
        const change = Math.floor(Math.random() * 5) - 2;
        return { ...item, wait: Math.max(0, item.wait + change) };
      }));

      // Fluctuate Occupancy
      setOccupancy(68000 + Math.floor(Math.random() * 500));

    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Notifications logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        const randomAmenity = amenities[Math.floor(Math.random() * amenities.length)];
        const isEmpty = randomAmenity.wait < 3;
        
        if (isEmpty) {
          addNotification('Optimal Time!', `${randomAmenity.name} has almost zero wait time right now.`, 'success');
        } else if (randomAmenity.wait > 20) {
          addNotification('High Congestion', `Avoid ${randomAmenity.name}, wait times exceed 20 mins.`, 'warning');
        }
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [amenities]);

  const addNotification = (title, message, type) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  useEffect(() => {
    setTimeout(() => {
      addNotification('Welcome, Attendee!', 'Your Smart Venue System is synced and actively monitoring crowds.', 'success');
    }, 1500);
  }, []);

  const avgWait = Math.round(amenities.reduce((s, i) => s + i.wait, 0) / amenities.length) || 0;

  return (
    <>
      {/* Toast Notifications */}
      <div className="notification-container">
        {notifications.map(n => (
          <div key={n.id} className={`toast ${n.type}-toast`}>
            <i className={`fa-solid ${n.type === 'success' ? 'fa-check-circle' : 'fa-triangle-exclamation'}`}></i>
            <div className="toast-content">
              <h4>{n.title}</h4>
              <p>{n.message}</p>
            </div>
          </div>
        ))}
      </div>

      <Sidebar />

      <div className="main-content">
        <Header />
        <h1 className="page-title">Venue Overview</h1>
        
        <MetricsPanel occupancy={occupancy} avgWait={avgWait} />

        <section className="dashboard-grid">
          <Heatmap />
          <WaitTimes amenities={amenities} />
        </section>

        <SmartRoute />
      </div>
    </>
  );
}

export default App;
