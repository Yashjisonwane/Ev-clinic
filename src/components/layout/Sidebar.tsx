import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    FiHome, FiUsers, FiCalendar, FiFileText, FiActivity,
    FiSettings, FiLogOut, FiPackage, FiUserPlus, FiGrid, FiDollarSign, FiPieChart
} from 'react-icons/fi';
import './Sidebar.css';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    const { user, logout } = useAuth() as any;
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };



    const renderMenuItems = () => {
        switch (user?.role) {
            case 'super_admin':
                return (
                    <>
                        <div className="nav-section">
                            <p className="nav-section-title">Dashboard</p>
                            <NavLink to="/super-admin" end className="nav-item">
                                <FiHome /> <span>Overview</span>
                            </NavLink>
                        </div>

                        <div className="nav-section">
                            <p className="nav-section-title">Management</p>
                            <NavLink to="/super-admin/clinics" className="nav-item">
                                <FiGrid /> <span>Companies</span>
                            </NavLink>
                            <NavLink to="/super-admin/modules" className="nav-item">
                                <FiPackage /> <span>Modules</span>
                            </NavLink>
                            <NavLink to="/super-admin/admins" className="nav-item">
                                <FiUserPlus /> <span>Admins</span>
                            </NavLink>
                        </div>

                        <div className="nav-section">
                            <p className="nav-section-title">System</p>
                            <NavLink to="/super-admin/audit-logs" className="nav-item">
                                <FiFileText /> <span>Audit Logs</span>
                            </NavLink>
                            <NavLink to="/super-admin/settings" className="nav-item">
                                <FiSettings /> <span>Settings</span>
                            </NavLink>
                        </div>
                    </>
                );
            case 'clinic_admin':
                return (
                    <>
                        <div className="nav-section">
                            <p className="nav-section-title">Overview</p>
                            <NavLink to="/clinic-admin" end className="nav-item">
                                <FiHome /> <span>Dashboard</span>
                            </NavLink>
                        </div>

                        <div className="nav-section">
                            <p className="nav-section-title">Management</p>
                            <NavLink to="/clinic-admin/staff" className="nav-item">
                                <FiUsers /> <span>Staff</span>
                            </NavLink>
                            <NavLink to="/clinic-admin/forms" className="nav-item">
                                <FiFileText /> <span>Forms</span>
                            </NavLink>
                            <NavLink to="/clinic-admin/booking-link" className="nav-item">
                                <FiGrid /> <span>Booking Link</span>
                            </NavLink>
                        </div>

                        <div className="nav-section">
                            <p className="nav-section-title">System</p>
                            <NavLink to="/clinic-admin/modules" className="nav-item">
                                <FiPackage /> <span>Modules</span>
                            </NavLink>
                            <NavLink to="/clinic-admin/audit-logs" className="nav-item">
                                <FiFileText /> <span>Audit Logs</span>
                            </NavLink>
                            <NavLink to="/clinic-admin/settings" className="nav-item">
                                <FiSettings /> <span>Settings</span>
                            </NavLink>
                        </div>
                    </>
                );
            case 'doctor':
                return (
                    <>
                        <NavLink to="/doctor" end className="nav-item">
                            <FiHome /> <span>Clinical Hub</span>
                        </NavLink>
                        <NavLink to="/doctor/patients" className="nav-item">
                            <FiUsers /> <span>My Patients</span>
                        </NavLink>
                        <NavLink to="/doctor/assessments" className="nav-item">
                            <FiActivity /> <span>Assessments</span>
                        </NavLink>
                        <NavLink to="/doctor/orders" className="nav-item">
                            <FiGrid /> <span>Medical Orders</span>
                        </NavLink>
                        <NavLink to="/doctor/revenue" className="nav-item">
                            <FiDollarSign /> <span>Earnings</span>
                        </NavLink>
                    </>
                );
            case 'reception':
                return (
                    <>
                        <NavLink to="/reception" end className="nav-item">
                            <FiHome /> <span>Front Desk</span>
                        </NavLink>
                        <NavLink to="/reception/calendar" className="nav-item">
                            <FiCalendar /> <span>Calendar</span>
                        </NavLink>
                        <NavLink to="/reception/bookings" className="nav-item">
                            <FiGrid /> <span>Bookings</span>
                        </NavLink>
                        <NavLink to="/reception/patients" className="nav-item">
                            <FiUsers /> <span>Registry</span>
                        </NavLink>
                        <NavLink to="/reception/billing" className="nav-item">
                            <FiPieChart /> <span>Billing</span>
                        </NavLink>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <aside className={`sidebar ${isOpen ? 'mobile-open' : ''}`}>
            <div className="sidebar-brand">
                <div className="brand-logo">
                    <img src="/sidebar-logo.jpg" alt="Logo" className="brand-icon-img" />
                </div>
                <div className="brand-text">
                    <h2>EV Clinic</h2>
                    <p>HOSPITAL OS</p>
                </div>
                <button className="sidebar-close" onClick={onClose}>×</button>
            </div>



            <nav className="sidebar-nav">
                {renderMenuItems()}
            </nav>

            <div className="sidebar-footer">
                <button className="logout-btn" onClick={handleLogout}>
                    <FiLogOut />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
