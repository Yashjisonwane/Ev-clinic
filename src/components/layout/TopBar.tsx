import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiBell, FiSearch, FiUser, FiChevronDown, FiActivity, FiLogOut, FiSettings, FiMenu } from 'react-icons/fi';
import './TopBar.css';

interface TopBarProps {
    onToggleSidebar: () => void;
}

const TopBar = ({ onToggleSidebar }: TopBarProps) => {
    const { user, selectedClinic, getUserClinics, selectClinic, logout } = useAuth() as any;
    const [isClinicDropdownOpen, setIsClinicDropdownOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const userClinics = getUserClinics() || [];

    const logoutAndRedirect = () => {
        logout();
        window.location.href = '/login';
    };

    return (
        <header className="topbar">
            <div className="topbar-left">
                <button className="mobile-toggle" onClick={onToggleSidebar}>
                    <FiMenu />
                </button>
                <div
                    className={`clinic-selector ${userClinics.length > 1 ? 'clickable' : ''}`}
                    onClick={() => userClinics.length > 1 && setIsClinicDropdownOpen(!isClinicDropdownOpen)}
                >
                    <FiActivity className="clinic-icon" />
                    <span className="clinic-name">{selectedClinic?.name || 'EV Platform'}</span>
                    {userClinics.length > 1 && <FiChevronDown className={`chevron ${isClinicDropdownOpen ? 'open' : ''}`} />}

                    {isClinicDropdownOpen && (
                        <div className="clinic-dropdown">
                            {userClinics.map((clinic: any) => (
                                <div
                                    key={clinic.id}
                                    className={`clinic-option ${selectedClinic?.id === clinic.id ? 'active' : ''}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        selectClinic(clinic);
                                        setIsClinicDropdownOpen(false);
                                    }}
                                >
                                    <span>{clinic.name}</span>
                                    {selectedClinic?.id === clinic.id && <div className="active-indicator"></div>}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="topbar-center">
                <div className="global-search">
                    <FiSearch className="search-icon" />
                    <input type="text" placeholder="Global search..." />
                </div>
            </div>

            <div className="topbar-right">
                <button className="notification-btn">
                    <FiBell />
                    <span className="notification-badge">3</span>
                </button>

                <div className="user-profile" onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}>
                    <span className="user-role">{user?.role?.replace('_', ' ')}</span>
                    <div className="user-avatar">
                        <FiUser />
                    </div>

                    {isProfileDropdownOpen && (
                        <div className="profile-dropdown">
                            <div className="profile-header">
                                <div className="profile-avatar-large">
                                    <FiUser />
                                </div>
                                <div className="profile-info">
                                    <h4>{user?.name}</h4>
                                    <p className="capitalize">{user?.role?.replace('_', ' ')}</p>
                                </div>
                            </div>
                            <div className="profile-divider"></div>
                            <button className="profile-menu-item">
                                <FiSettings />
                                <span>Settings</span>
                            </button>
                            <button className="profile-menu-item logout" onClick={logoutAndRedirect}>
                                <FiLogOut />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default TopBar;
