import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FiPlus, FiSearch, FiUser, FiCheck, FiLock, FiEye, FiEdit, FiTrash2, FiPower } from 'react-icons/fi';
import Modal from '../../components/Modal';
import ConfirmModal from '../../components/ConfirmModal';
import './Admins.css';

const ClinicAdmins = () => {
    const { clinics, staff, addStaff, toggleStaffStatus, deleteStaff } = useApp() as any;
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedAdmin, setSelectedAdmin] = useState<any>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [confirmAction, setConfirmAction] = useState<any>(null);

    const [newAdmin, setNewAdmin] = useState({ name: '', email: '', clinicId: '', password: '' });

    const administrators = (staff as any[]).filter(s => s.role === 'clinic_admin');
    const filteredAdmins = administrators.filter(a =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleCreateAdmin = (e: any) => {
        e.preventDefault();
        if (isEditMode && selectedAdmin) {
            // Update logic here if available in AppContext, for now we add new or just simulate
            addStaff({
                ...newAdmin,
                id: selectedAdmin.id, // Keep ID for update simulation
                role: 'clinic_admin',
                clinics: [parseInt(newAdmin.clinicId)],
                joined: selectedAdmin.joined || new Date().toISOString().split('T')[0],
                status: selectedAdmin.status || 'active'
            });
        } else {
            addStaff({
                ...newAdmin,
                role: 'clinic_admin',
                clinics: [parseInt(newAdmin.clinicId)],
                joined: new Date().toISOString().split('T')[0],
                status: 'active'
            });
        }
        setIsSuccess(true);
        setTimeout(() => {
            setIsSuccess(false);
            setIsModalOpen(false);
            setIsEditMode(false);
            setSelectedAdmin(null);
            setNewAdmin({ name: '', email: '', clinicId: '', password: '' });
        }, 2000);
    };

    const handleEdit = (admin: any) => {
        setSelectedAdmin(admin);
        setNewAdmin({
            name: admin.name,
            email: admin.email,
            clinicId: admin.clinics?.[0]?.toString() || '',
            password: '••••••••' // Masked for edit
        });
        setIsEditMode(true);
        setIsModalOpen(true);
    };

    const openCreateModal = () => {
        setIsEditMode(false);
        setSelectedAdmin(null);
        setNewAdmin({ name: '', email: '', clinicId: '', password: '' });
        setIsModalOpen(true);
    };

    const handleToggleStatus = (admin: any) => {
        setConfirmAction({
            type: 'toggle',
            admin,
            title: `${admin.status === 'active' ? 'Deactivate' : 'Activate'} Administrator?`,
            message: `Are you sure you want to ${admin.status === 'active' ? 'deactivate' : 'activate'} "${admin.name}"? ${admin.status === 'active' ? 'They will not be able to log in.' : 'They will regain access.'}`,
            variant: admin.status === 'active' ? 'danger' : 'info'
        });
    };

    const handleDelete = (admin: any) => {
        setConfirmAction({
            type: 'delete',
            admin,
            title: 'Delete Administrator?',
            message: `Are you sure you want to permanently delete "${admin.name}"? This action cannot be undone and their account will be removed.`,
            variant: 'danger'
        });
    };

    const handleConfirm = () => {
        if (confirmAction?.type === 'toggle') {
            toggleStaffStatus(confirmAction.admin.id);
        } else if (confirmAction?.type === 'delete') {
            deleteStaff(confirmAction.admin.id);
        }
        setConfirmAction(null);
    };

    const handleViewDetails = (admin: any) => {
        setSelectedAdmin(admin);
        setIsViewModalOpen(true);
    };

    return (
        <div className="admins-page">
            <div className="page-header">
                <div>
                    <h1>Platform Administrators</h1>
                    <p>Manage and assign administrators to clinical facilities.</p>
                </div>
                <button className="btn btn-primary btn-with-icon" onClick={openCreateModal}>
                    <FiPlus />
                    <span>Create New Admin</span>
                </button>
            </div>

            <div className="table-controls card">
                <div className="search-box">
                    <FiSearch />
                    <input
                        type="text"
                        placeholder="Search administrators..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="table-container card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Admin Name</th>
                            <th>Work Email</th>
                            <th>Assigned Clinics</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAdmins.map((admin: any) => (
                            <tr key={admin.id}>
                                <td>
                                    <div className="admin-cell">
                                        <div className="admin-avatar"><FiUser /></div>
                                        <span className="clickable" onClick={() => handleViewDetails(admin)}>
                                            {admin.name}
                                        </span>
                                    </div>
                                </td>
                                <td>{admin.email}</td>
                                <td>
                                    {(admin.clinics as any[] || []).map(cid => {
                                        const clinic = (clinics as any[]).find(c => c.id === cid);
                                        return <span key={cid} className="clinic-mini-badge">{clinic?.name}</span>;
                                    })}
                                </td>
                                <td>
                                    <span className={`status-pill ${admin.status || 'active'}`}>
                                        {admin.status || 'active'}
                                    </span>
                                </td>
                                <td>
                                    <div className="action-btns">
                                        <button className="btn-icon" onClick={() => handleViewDetails(admin)} title="View Details">
                                            <FiEye />
                                        </button>
                                        <button className="btn-icon" onClick={() => handleEdit(admin)} title="Edit">
                                            <FiEdit />
                                        </button>
                                        <button
                                            className="btn-icon"
                                            onClick={() => handleToggleStatus(admin)}
                                            title={admin.status === 'active' ? 'Deactivate' : 'Activate'}
                                        >
                                            <FiPower />
                                        </button>
                                        <button className="btn-icon delete" onClick={() => handleDelete(admin)} title="Delete">
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditMode ? "Edit Clinic Admin" : "Create Clinic Admin"}>
                {isSuccess ? (
                    <div className="success-message text-center p-lg">
                        <FiCheck size={48} color="#10B981" />
                        <h3>Admin {isEditMode ? 'Updated' : 'Created'}!</h3>
                        <p>User account has been {isEditMode ? 'updated' : 'provisioned and assigned'}.</p>
                    </div>
                ) : (
                    <form className="modal-form" onSubmit={handleCreateAdmin}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" required value={newAdmin.name} onChange={e => setNewAdmin({ ...newAdmin, name: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" required value={newAdmin.email} onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label>Assign Primary Clinic</label>
                            <select required value={newAdmin.clinicId} onChange={e => setNewAdmin({ ...newAdmin, clinicId: e.target.value })}>
                                <option value="">Select Clinic...</option>
                                {(clinics as any[]).map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        {!isEditMode && (
                            <div className="form-group">
                                <label>Temporary Password</label>
                                <div className="input-with-icon">
                                    <FiLock className="input-icon" />
                                    <input type="password" required value={newAdmin.password} onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })} />
                                </div>
                            </div>
                        )}
                        <div className="modal-actions">
                            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                            <button type="submit" className="btn btn-primary">{isEditMode ? 'Update' : 'Create'} Account</button>
                        </div>
                    </form>
                )}
            </Modal>

            <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Admin Details">
                {selectedAdmin && (
                    <div className="admin-details">
                        <div className="details-header">
                            <div className="admin-avatar-lg"><FiUser /></div>
                            <div>
                                <h2>{selectedAdmin.name}</h2>
                                <p className="text-secondary">{selectedAdmin.email}</p>
                            </div>
                        </div>
                        <div className="details-grid mt-lg">
                            <div className="detail-item">
                                <label>Assigned Clinics</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                                    {(selectedAdmin.clinics as any[] || []).map(cid => {
                                        const clinic = (clinics as any[]).find(c => c.id === cid);
                                        return <span key={cid} className="clinic-mini-badge">{clinic?.name}</span>;
                                    })}
                                </div>
                            </div>
                            <div className="detail-item">
                                <label>Status</label>
                                <p><span className={`status-pill ${selectedAdmin.status || 'active'}`}>{selectedAdmin.status || 'active'}</span></p>
                            </div>
                            <div className="detail-item">
                                <label>Joined Date</label>
                                <p>{selectedAdmin.joined || 'N/A'}</p>
                            </div>
                            <div className="detail-item">
                                <label>Role</label>
                                <p>Clinic Administrator</p>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>

            <ConfirmModal
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={handleConfirm}
                title={confirmAction?.title || ''}
                message={confirmAction?.message || ''}
                variant={confirmAction?.variant || 'warning'}
                confirmText={confirmAction?.type === 'delete' ? 'Delete' : 'Confirm'}
            />
        </div>
    );
};

export default ClinicAdmins;
