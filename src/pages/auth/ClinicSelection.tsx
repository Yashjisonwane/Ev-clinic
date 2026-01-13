import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiActivity, FiCheck, FiMapPin, FiBriefcase } from 'react-icons/fi';
import './ClinicSelection.css';

const ClinicSelection = () => {
    const { user, selectClinic, getUserClinics } = useAuth() as any;
    const navigate = useNavigate();
    const clinics = getUserClinics();

    const getRoleDisplayName = (role: string) => {
        const roleNames: Record<string, string> = {
            super_admin: 'System Administrator',
            clinic_admin: 'Clinic Administrator',
            doctor: 'Medical Doctor',
            reception: 'Front Desk Staff',
            pharmacist: 'Pharmacist',
            radiologist: 'Radiologist',
            lab_technician: 'Laboratory Technician'
        };
        return roleNames[role] || role;
    };

    const handleSelect = (clinic: any) => {
        selectClinic(clinic);
        const paths: Record<string, string> = {
            super_admin: '/super-admin',
            clinic_admin: '/clinic-admin',
            admission: '/reception',
            reception: '/reception',
            doctor: '/doctor',
            patient: '/patient'
        };
        const primaryRole = user.roles ? user.roles[0] : (user.role || 'patient');
        navigate(paths[primaryRole] || '/');
    };

    return (
        <div className="selection-container">
            <div className="selection-card fade-in-up">
                <div className="selection-header">
                    <div className="brand-logo-small mb-md">
                        <FiActivity size={32} />
                    </div>
                    <h1>Select Your Facility</h1>
                    <p className="selection-subtitle">
                        Welcome back, <strong>{user?.name}</strong>
                    </p>
                    <p className="selection-helper">
                        You have access to multiple clinics. Please choose one to continue.
                    </p>
                </div>

                <div className="clinics-list mt-lg">
                    {clinics.length === 0 ? (
                        <div className="no-clinics-message">
                            <FiMapPin size={48} />
                            <h3>No Clinics Assigned</h3>
                            <p>Please contact your System Administrator for clinic access.</p>
                        </div>
                    ) : (
                        clinics.map((clinic: any) => (
                            <div
                                key={clinic.id}
                                className="clinic-option-card"
                                onClick={() => handleSelect(clinic)}
                                role="button"
                                tabIndex={0}
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        handleSelect(clinic);
                                    }
                                }}
                            >
                                <div className="clinic-card-content">
                                    <div className="clinic-info">
                                        <h3>{clinic.name}</h3>
                                        <div className="clinic-meta">
                                            <span className="clinic-location">
                                                <FiMapPin size={14} />
                                                {clinic.location}
                                            </span>
                                            <span className="clinic-role">
                                                <FiBriefcase size={14} />
                                                {getRoleDisplayName(user.roles ? user.roles[0] : user.role)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="select-icon">
                                        <FiCheck />
                                    </div>
                                </div>
                                <div className="clinic-card-hover-effect"></div>
                            </div>
                        ))
                    )}
                </div>

                {clinics.length > 0 && (
                    <div className="selection-footer">
                        <p className="footer-note">
                            Your selection will be remembered for this session
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClinicSelection;
