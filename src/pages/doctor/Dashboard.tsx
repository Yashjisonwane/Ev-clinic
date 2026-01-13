import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { FiUsers, FiClock, FiFileText, FiDollarSign, FiPlus, FiEye, FiActivity } from 'react-icons/fi';
import Modal from '../../components/Modal';
import './Dashboard.css';

const DoctorDashboard = () => {
    const { bookings, patients } = useApp() as any;
    const { user, selectedClinic } = useAuth() as any;
    const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);

    // Filter appointments for THIS doctor in THIS clinic
    const docAppointments = (bookings as any[]).filter(b =>
        parseInt(b.doctorId) === user.id &&
        b.clinicId === selectedClinic?.id &&
        b.status !== 'Cancelled'
    );

    // Patients of this clinic
    const clinicPatients = patients; // Filtered patients logic could be added here if clinicId exists on patients

    return (
        <div className="doctor-dashboard">
            <div className="page-header-simple">
                <h1 className="dashboard-title">Clinical Hub</h1>
                <p className="welcome-text">Welcome back, <strong>{user.name.startsWith('Dr.') ? user.name : `Dr. ${user.name}`}</strong>. Here's your overview for today.</p>
            </div>

            {/* Premium Stat Cards - Matching tall style */}
            <div className="stats-grid-four">
                <div className="stat-card-minimal">
                    <div className="stat-icon-square" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366F1' }}>
                        <FiClock />
                    </div>
                    <p className="stat-label-small">Today's Appointments</p>
                    <h3 className="stat-value-large">{docAppointments.length}</h3>
                </div>
                <div className="stat-card-minimal">
                    <div className="stat-icon-square" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}>
                        <FiUsers />
                    </div>
                    <p className="stat-label-small">Patients Seen Today</p>
                    <h3 className="stat-value-large">{docAppointments.filter(b => b.status === 'Checked In').length}</h3>
                </div>
                <div className="stat-card-minimal">
                    <div className="stat-icon-square" style={{ background: 'rgba(251, 191, 36, 0.1)', color: '#D97706' }}>
                        <FiFileText />
                    </div>
                    <p className="stat-label-small">Pending Reports</p>
                    <h3 className="stat-value-large">0</h3>
                </div>
                <div className="stat-card-minimal">
                    <div className="stat-icon-square" style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8B5CF6' }}>
                        <FiActivity />
                    </div>
                    <p className="stat-label-small">Total Patients</p>
                    <h3 className="stat-value-large">{clinicPatients.length}</h3>
                </div>
            </div>

            {/* Quick Actions Container */}
            <div className="quick-actions-section">
                <h3 className="section-title-small">Quick Actions</h3>
                <div className="quick-actions-grid">
                    <button className="quick-action-card">
                        <div className="quick-action-icon"><FiPlus /></div>
                        <span className="quick-action-label">Add Assessment</span>
                    </button>
                    <button className="quick-action-card">
                        <div className="quick-action-icon"><FiFileText /></div>
                        <span className="quick-action-label">Create Order</span>
                    </button>
                    <button className="quick-action-card">
                        <div className="quick-action-icon"><FiEye /></div>
                        <span className="quick-action-label">View Patients</span>
                    </button>
                    <button className="quick-action-card">
                        <div className="quick-action-icon"><FiDollarSign /></div>
                        <span className="quick-action-label">View Earnings</span>
                    </button>
                </div>
            </div>

            {/* Today's Schedule - Match centered empty state */}
            <div className="schedule-container">
                <div className="schedule-header-box">
                    <h3>Today's Schedule</h3>
                    <span className="schedule-badge">{docAppointments.length} appointments</span>
                </div>

                <div className="schedule-divider"></div>

                <div className="empty-info">
                    <FiClock />
                    <p>No appointments scheduled for today</p>
                </div>
            </div>

            {/* Bottom Sections */}
            <div className="dashboard-bottom-grid">
                <div className="bottom-card-container">
                    <div className="bottom-card-header">
                        <h3>Recent Patients</h3>
                        <a href="#" className="all-link">View All →</a>
                    </div>
                    <div className="no-entries">No patients assigned yet</div>
                </div>

                <div className="bottom-card-container">
                    <div className="bottom-card-header">
                        <h3>Pending Tasks</h3>
                    </div>
                    <div className="no-entries">All caught up! 🎉</div>
                </div>
            </div>

            {/* Consultation Modal Placeholder */}
            <Modal isOpen={isAssessmentModalOpen} onClose={() => setIsAssessmentModalOpen(false)} title="Patient Consultation">
                <div className="p-lg">Consultation components here...</div>
            </Modal>
        </div>
    );
};

export default DoctorDashboard;
