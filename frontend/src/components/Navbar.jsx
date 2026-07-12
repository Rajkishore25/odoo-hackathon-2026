import { Bell, User, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar({ title }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-title">{title}</h1>
      </div>

      <div className="navbar-right">
        <div className="navbar-item">
          <button
            className="navbar-icon-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            <span className="navbar-badge">3</span>
          </button>

          {showNotifications && (
            <div className="navbar-dropdown">
              <div className="navbar-dropdown-header">
                <span>Notifications</span>
              </div>
              <div className="navbar-dropdown-item">
                <p className="navbar-notification-title">Maintenance Due</p>
                <p className="navbar-notification-text">Vehicle TRK-001 needs service</p>
              </div>
              <div className="navbar-dropdown-item">
                <p className="navbar-notification-title">Trip Completed</p>
                <p className="navbar-notification-text">Trip #1234 marked as complete</p>
              </div>
              <div className="navbar-dropdown-item">
                <p className="navbar-notification-title">New Driver Added</p>
                <p className="navbar-notification-text">John Doe joined the team</p>
              </div>
            </div>
          )}
        </div>

        <div className="navbar-item">
          <button
            className="navbar-profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="navbar-avatar">
              <User size={18} />
            </div>
            <span className="navbar-username">Admin User</span>
            <ChevronDown size={16} />
          </button>

          {showProfile && (
            <div className="navbar-dropdown">
              <div className="navbar-dropdown-item">Profile</div>
              <div className="navbar-dropdown-item">Settings</div>
              <div className="navbar-dropdown-divider"></div>
              <div className="navbar-dropdown-item">Logout</div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
