import React, { useState } from 'react';
import { Save, Lock, User, Bell, Monitor } from 'lucide-react';

const AdminSettings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    // Mock State for Profile
    const [profile, setProfile] = useState({
        name: 'Admin User',
        email: 'admin@vajraretail.com',
        role: 'Super Admin',
        bio: 'Managing the entire retail operations.'
    });

    const [notifications, setNotifications] = useState({
        emailAlerts: true,
        orderUpdates: true,
        promoEmails: false
    });

    const handleProfileChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleToggle = (key) => {
        setNotifications({ ...notifications, [key]: !notifications[key] });
    };

    return (
        <div className="dashboard-section p-4">
            <h2 className="mb-4">Settings</h2>

            <div className="row">
                {/* Settings Sidebar */}
                <div className="col-md-3 mb-4">
                    <div className="card shadow-sm border-0">
                        <div className="list-group list-group-flush">
                            <button
                                className={`list-group-item list-group-item-action d-flex align-items-center gap-2 ${activeTab === 'profile' ? 'active' : ''}`}
                                onClick={() => setActiveTab('profile')}
                            >
                                <User size={18} /> Profile
                            </button>
                            <button
                                className={`list-group-item list-group-item-action d-flex align-items-center gap-2 ${activeTab === 'security' ? 'active' : ''}`}
                                onClick={() => setActiveTab('security')}
                            >
                                <Lock size={18} /> Security
                            </button>
                            <button
                                className={`list-group-item list-group-item-action d-flex align-items-center gap-2 ${activeTab === 'notifications' ? 'active' : ''}`}
                                onClick={() => setActiveTab('notifications')}
                            >
                                <Bell size={18} /> Notifications
                            </button>
                            <button
                                className={`list-group-item list-group-item-action d-flex align-items-center gap-2 ${activeTab === 'appearance' ? 'active' : ''}`}
                                onClick={() => setActiveTab('appearance')}
                            >
                                <Monitor size={18} /> Appearance
                            </button>
                        </div>
                    </div>
                </div>

                {/* Settings Content */}
                <div className="col-md-9">
                    <div className="card shadow-sm border-0 p-4">

                        {/* Profile Tab */}
                        {activeTab === 'profile' && (
                            <div>
                                <h4 className="mb-4">Public Profile</h4>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Name</label>
                                        <input type="text" className="form-control" name="name" value={profile.name} onChange={handleProfileChange} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-control" name="email" value={profile.email} disabled />
                                        <small className="text-muted">Email cannot be changed.</small>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Role</label>
                                        <input type="text" className="form-control" value={profile.role} disabled />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Bio</label>
                                        <textarea className="form-control" name="bio" rows="4" value={profile.bio} onChange={handleProfileChange}></textarea>
                                    </div>
                                    <div className="col-12 mt-4">
                                        <button className="btn btn-primary d-flex align-items-center gap-2">
                                            <Save size={18} /> Save Changes
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Security Tab */}
                        {activeTab === 'security' && (
                            <div>
                                <h4 className="mb-4">Security Settings</h4>
                                <div className="mb-3">
                                    <label className="form-label">Current Password</label>
                                    <input type="password" class="form-control" placeholder="Enter current password" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">New Password</label>
                                    <input type="password" class="form-control" placeholder="Enter new password" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Confirm New Password</label>
                                    <input type="password" class="form-control" placeholder="Confirm new password" />
                                </div>
                                <button className="btn btn-warning mt-2">Update Password</button>
                            </div>
                        )}

                        {/* Notifications Tab */}
                        {activeTab === 'notifications' && (
                            <div>
                                <h4 className="mb-4">Notification Preferences</h4>
                                <div className="form-check form-switch mb-3">
                                    <input className="form-check-input" type="checkbox" checked={notifications.emailAlerts} onChange={() => handleToggle('emailAlerts')} />
                                    <label className="form-check-label">Email Alerts for New Orders</label>
                                </div>
                                <div className="form-check form-switch mb-3">
                                    <input className="form-check-input" type="checkbox" checked={notifications.orderUpdates} onChange={() => handleToggle('orderUpdates')} />
                                    <label className="form-check-label">SMS Notifications for Returns</label>
                                </div>
                                <div className="form-check form-switch mb-3">
                                    <input className="form-check-input" type="checkbox" checked={notifications.promoEmails} onChange={() => handleToggle('promoEmails')} />
                                    <label className="form-check-label">Receive Marketing Newsletter</label>
                                </div>
                                <button className="btn btn-secondary mt-2">Save Preferences</button>
                            </div>
                        )}

                        {/* Appearance Tab */}
                        {activeTab === 'appearance' && (
                            <div>
                                <h4 className="mb-4">Appearance</h4>
                                <div className="d-flex gap-3">
                                    <button className="btn btn-outline-dark active w-100 p-3">
                                        Light Mode
                                    </button>
                                    <button className="btn btn-outline-secondary w-100 p-3" disabled>
                                        Dark Mode (Pro)
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
