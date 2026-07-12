import { useState } from 'react';
import { User, Bell, Lock, Globe, Save } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Badge from '../../components/Badge';
import './Settings.css';

const languageOptions = [
  { label: 'English', value: 'en' },
  { label: 'Spanish', value: 'es' },
  { label: 'French', value: 'fr' }
];

const timezoneOptions = [
  { label: 'UTC-5 (Eastern)', value: 'America/New_York' },
  { label: 'UTC-6 (Central)', value: 'America/Chicago' },
  { label: 'UTC-7 (Mountain)', value: 'America/Denver' },
  { label: 'UTC-8 (Pacific)', value: 'America/Los_Angeles' }
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@transitops.com',
    phone: '+1 234-567-8900',
    company: 'TransitOps Inc.'
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    maintenanceAlerts: true,
    tripUpdates: false
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'preferences', label: 'Preferences', icon: Globe }
  ];

  const handleSave = () => {
    console.log('Settings saved');
  };

  return (
    <div className="settings">
      <div className="settings-header">
        <div>
          <h1 className="settings-title">Settings</h1>
          <p className="settings-subtitle">Manage your account and preferences</p>
        </div>
        <Button variant="primary" icon={<Save size={18} />} onClick={handleSave}>
          Save Changes
        </Button>
      </div>

      <div className="settings-layout">
        <div className="settings-sidebar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`settings-tab ${activeTab === tab.id ? 'settings-tab-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="settings-content">
          {activeTab === 'profile' && (
            <Card title="Profile Information">
              <div className="settings-form">
                <div className="profile-avatar-section">
                  <div className="profile-avatar-large">
                    <User size={48} />
                  </div>
                  <div>
                    <Button variant="secondary" size="sm">Change Avatar</Button>
                    <p className="avatar-hint">JPG, PNG or GIF. Max size 2MB</p>
                  </div>
                </div>

                <Input
                  label="Full Name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
                <Input
                  label="Company"
                  value={profile.company}
                  onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                />
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card title="Notification Preferences">
              <div className="settings-form">
                <div className="settings-section">
                  <h3 className="section-title">Email Notifications</h3>
                  <div className="settings-toggle-list">
                    <div className="settings-toggle-item">
                      <div>
                        <p className="toggle-label">Email Notifications</p>
                        <p className="toggle-description">Receive notifications via email</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.emailNotifications}
                          onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="settings-toggle-item">
                      <div>
                        <p className="toggle-label">Push Notifications</p>
                        <p className="toggle-description">Receive push notifications</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.pushNotifications}
                          onChange={(e) => setNotifications({ ...notifications, pushNotifications: e.target.checked })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="settings-section">
                  <h3 className="section-title">Alert Preferences</h3>
                  <div className="settings-toggle-list">
                    <div className="settings-toggle-item">
                      <div>
                        <p className="toggle-label">Maintenance Alerts</p>
                        <p className="toggle-description">Get notified about vehicle maintenance</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.maintenanceAlerts}
                          onChange={(e) => setNotifications({ ...notifications, maintenanceAlerts: e.target.checked })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="settings-toggle-item">
                      <div>
                        <p className="toggle-label">Trip Updates</p>
                        <p className="toggle-description">Receive updates on trip status</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.tripUpdates}
                          onChange={(e) => setNotifications({ ...notifications, tripUpdates: e.target.checked })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card title="Security Settings">
              <div className="settings-form">
                <div className="security-status">
                  <Badge variant="success">Account Secure</Badge>
                  <p className="security-text">Your account is protected with strong security measures</p>
                </div>

                <Input
                  label="Current Password"
                  type="password"
                  placeholder="Enter current password"
                />
                <Input
                  label="New Password"
                  type="password"
                  placeholder="Enter new password"
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="Confirm new password"
                />

                <Button variant="primary">Update Password</Button>
              </div>
            </Card>
          )}

          {activeTab === 'preferences' && (
            <Card title="Application Preferences">
              <div className="settings-form">
                <Select
                  label="Language"
                  options={languageOptions}
                  value="en"
                />
                <Select
                  label="Timezone"
                  options={timezoneOptions}
                  value="America/New_York"
                />
                <div className="settings-section">
                  <h3 className="section-title">Display Settings</h3>
                  <p className="section-description">Customize how the application looks</p>
                  <Badge variant="default">Dark theme is active</Badge>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
