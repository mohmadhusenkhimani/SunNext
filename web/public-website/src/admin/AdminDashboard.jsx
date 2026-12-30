
import React, { useEffect, useMemo, useState } from 'react';
import API from '../services/api';

const serviceOptions = [
    'Solar Panels',
    'Solar Batteries',
    'Smart Air-Conditioning',
    'Hot Water',
    'LED Lighting',
    'Other'
];

const propertyOptions = ['Homeowner', 'Renter', 'Business'];
const statusOptions = ['Pending', 'Contacted', 'Completed'];
const ITEMS_PER_PAGE = 5;

const emptyForm = {
    name: '',
    email: '',
    phone: '',
    propertyType: 'Homeowner',
    postcode: '',
    service: 'Solar Panels',
    message: ''
};

function AdminDashboard() {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [updatingId, setUpdatingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [success, setSuccess] = useState('');

    const [selectedEnquiry, setSelectedEnquiry] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);

    // Search and filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [serviceFilter, setServiceFilter] = useState('All');

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);

    // Edit enquiry states
    const [editingEnquiry, setEditingEnquiry] = useState(null);
    const [editForm, setEditForm] = useState(emptyForm);
    const [editLoading, setEditLoading] = useState(false);
    const [editError, setEditError] = useState('');

    // Fetch enquiries
    const fetchEnquiries = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/admin/enquiries');
            setEnquiries(response.data.data || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load enquiries. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnquiries();
    }, []);

    // Reset pagination when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter, serviceFilter]);

    // Statistics
    const statistics = {
        total: enquiries.length,
        pending: enquiries.filter(item => item.status === 'Pending').length,
        contacted: enquiries.filter(item => item.status === 'Contacted').length,
        completed: enquiries.filter(item => item.status === 'Completed').length
    };

    // Search and filter enquiries
    const filteredEnquiries = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        return enquiries.filter(item => {
            const matchesSearch =
                item.name?.toLowerCase().includes(search) ||
                item.email?.toLowerCase().includes(search) ||
                item.phone?.toLowerCase().includes(search);

            const matchesStatus =
                statusFilter === 'All' || item.status === statusFilter;

            const matchesService =
                serviceFilter === 'All' || item.service === serviceFilter;

            return matchesSearch && matchesStatus && matchesService;
        });
    }, [enquiries, searchTerm, statusFilter, serviceFilter]);

    // Pagination calculations
    const totalPages = Math.ceil(
        filteredEnquiries.length / ITEMS_PER_PAGE
    );

    const paginatedEnquiries = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

        return filteredEnquiries.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE
        );
    }, [filteredEnquiries, currentPage]);

    // Keep current page valid
    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        } else if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [currentPage, totalPages]);

    // Clear filters
    const clearFilters = () => {
        setSearchTerm('');
        setStatusFilter('All');
        setServiceFilter('All');
        setCurrentPage(1);
    };

    // Export enquiries to CSV
    const handleExportCSV = () => {
        if (filteredEnquiries.length === 0) {
            setError('There are no enquiries available to export.');
            return;
        }

        try {
            const headers = [
                'Customer Name',
                'Email',
                'Phone',
                'Property Type',
                'Postcode',
                'Service',
                'Status',
                'Message',
                'Created At'
            ];

            const escapeCSV = (value) => {
                const text = String(value ?? '');
                return `"${text.replace(/"/g, '""')}"`;
            };

            const rows = filteredEnquiries.map(item => [
                item.name,
                item.email,
                item.phone,
                item.propertyType,
                item.postcode,
                item.service,
                item.status,
                item.message || '',
                item.createdAt
                    ? new Date(item.createdAt).toLocaleString()
                    : ''
            ]);

            const csvContent = [
                headers.map(escapeCSV).join(','),
                ...rows.map(row =>
                    row.map(escapeCSV).join(',')
                )
            ].join('\r\n');

            const blob = new Blob(
                ['\uFEFF' + csvContent],
                { type: 'text/csv;charset=utf-8;' }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            const date = new Date().toISOString().slice(0, 10);

            link.href = url;
            link.download = `SunNext-Enquiries-${date}.csv`;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            URL.revokeObjectURL(url);

            setError('');
            setSuccess(
                `${filteredEnquiries.length} enquiries exported successfully.`
            );
        } catch (err) {
            console.error('CSV Export Error:', err);
            setError('Unable to export enquiries. Please try again.');
        }
    };

    // View enquiry details
    const handleViewDetails = async (id) => {
        try {
            setDetailsLoading(true);
            setSelectedEnquiry(null);

            const response = await API.get(`/admin/enquiries/${id}`);
            setSelectedEnquiry(response.data.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load enquiry details.'
            );
        } finally {
            setDetailsLoading(false);
        }
    };

    // Open edit modal
    const handleEdit = (item) => {
        setEditError('');
        setError('');
        setEditingEnquiry(item);

        setEditForm({
            name: item.name || '',
            email: item.email || '',
            phone: item.phone || '',
            propertyType: item.propertyType || 'Homeowner',
            postcode: item.postcode || '',
            service: item.service || 'Solar Panels',
            message: item.message || ''
        });
    };

    // Handle edit form input
    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditForm(previous => ({
            ...previous,
            [name]: value
        }));
    };

    // Save edited enquiry
    const handleSaveEdit = async (e) => {
        e.preventDefault();

        setEditError('');
        setSuccess('');

        if (
            !editForm.name.trim() ||
            !editForm.email.trim() ||
            !editForm.phone.trim() ||
            !editForm.propertyType ||
            !editForm.postcode.trim() ||
            !editForm.service
        ) {
            setEditError('Please fill in all required fields.');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(editForm.email.trim())) {
            setEditError('Please enter a valid email address.');
            return;
        }

        if (!/^\d{4}$/.test(editForm.postcode.trim())) {
            setEditError('Postcode must contain exactly 4 digits.');
            return;
        }

        try {
            setEditLoading(true);

            const response = await API.put(
                `/admin/enquiries/${editingEnquiry._id}`,
                {
                    ...editForm,
                    name: editForm.name.trim(),
                    email: editForm.email.trim().toLowerCase(),
                    phone: editForm.phone.trim(),
                    postcode: editForm.postcode.trim(),
                    message: editForm.message.trim()
                }
            );

            const updatedEnquiry = response.data.data;

            setEnquiries(previous =>
                previous.map(item =>
                    item._id === updatedEnquiry._id
                        ? updatedEnquiry
                        : item
                )
            );

            // Update details modal if it is open
            if (selectedEnquiry?._id === updatedEnquiry._id) {
                setSelectedEnquiry(updatedEnquiry);
            }

            setEditingEnquiry(null);
            setEditForm(emptyForm);
            setSuccess('Enquiry updated successfully.');
        } catch (err) {
            setEditError(
                err.response?.data?.message ||
                'Unable to update enquiry. Please try again.'
            );
        } finally {
            setEditLoading(false);
        }
    };

    // Close edit modal
    const closeEditModal = () => {
        if (editLoading) return;

        setEditingEnquiry(null);
        setEditForm(emptyForm);
        setEditError('');
    };

    // Update enquiry status
    const handleStatusChange = async (id, status) => {
        try {
            setUpdatingId(id);
            setSuccess('');
            setError('');

            await API.patch(`/admin/enquiries/${id}/status`, { status });

            setEnquiries(previous =>
                previous.map(item =>
                    item._id === id ? { ...item, status } : item
                )
            );

            if (selectedEnquiry?._id === id) {
                setSelectedEnquiry(previous => ({
                    ...previous,
                    status
                }));
            }

            setSuccess('Enquiry status updated successfully.');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to update enquiry status.'
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // Delete enquiry
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this enquiry?'
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            setSuccess('');
            setError('');

            await API.delete(`/admin/enquiries/${id}`);

            setEnquiries(previous =>
                previous.filter(item => item._id !== id)
            );

            setSuccess('Enquiry deleted successfully.');

            if (selectedEnquiry?._id === id) {
                setSelectedEnquiry(null);
            }

            if (editingEnquiry?._id === id) {
                closeEditModal();
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to delete enquiry.'
            );
        } finally {
            setDeletingId(null);
        }
    };

    // Status badge styling
    const getStatusClass = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-warning text-dark';
            case 'Contacted':
                return 'bg-info text-dark';
            case 'Completed':
                return 'bg-success';
            default:
                return 'bg-secondary';
        }
    };

    return (
        <div className="container-fluid py-5 px-4">

            {/* Dashboard Header */}
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <h2 className="fw-bold mb-1">
                        Admin Dashboard
                    </h2>
                    <p className="text-muted mb-0">
                        Manage customer enquiries and requests.
                    </p>
                </div>

                <button
                    className="btn btn-outline-primary"
                    onClick={fetchEnquiries}
                    disabled={loading}
                >
                    {loading ? 'Refreshing...' : 'Refresh Enquiries'}
                </button>
            </div>

            {/* Messages */}
            {error && (
                <div className="alert alert-danger alert-dismissible">
                    {error}
                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setError('')}
                    />
                </div>
            )}

            {success && (
                <div className="alert alert-success alert-dismissible">
                    {success}
                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setSuccess('')}
                    />
                </div>
            )}

            {/* Statistics */}
            <div className="row g-3 mb-4">
                {[
                    {
                        title: 'Total Enquiries',
                        value: statistics.total,
                        color: 'primary'
                    },
                    {
                        title: 'Pending',
                        value: statistics.pending,
                        color: 'warning'
                    },
                    {
                        title: 'Contacted',
                        value: statistics.contacted,
                        color: 'info'
                    },
                    {
                        title: 'Completed',
                        value: statistics.completed,
                        color: 'success'
                    }
                ].map(item => (
                    <div className="col-md-3" key={item.title}>
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body">
                                <p className="text-muted mb-2">
                                    {item.title}
                                </p>
                                <h3 className={`fw-bold text-${item.color} mb-0`}>
                                    {item.value}
                                </h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Search and Filters */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="fw-bold mb-3">
                        Search and Filter Enquiries
                    </h5>

                    <div className="row g-3">
                        <div className="col-lg-4">
                            <label className="form-label fw-semibold">
                                Search
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search name, email or phone..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="col-lg-3">
                            <label className="form-label fw-semibold">
                                Filter by Status
                            </label>

                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Statuses</option>
                                {statusOptions.map(status => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-lg-3">
                            <label className="form-label fw-semibold">
                                Filter by Service
                            </label>

                            <select
                                className="form-select"
                                value={serviceFilter}
                                onChange={e => setServiceFilter(e.target.value)}
                            >
                                <option value="All">All Services</option>

                                {serviceOptions.map(service => (
                                    <option key={service} value={service}>
                                        {service}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-lg-2 d-flex align-items-end">
                            <button
                                className="btn btn-outline-secondary w-100"
                                onClick={clearFilters}
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>

                    <div className="mt-3 text-muted small">
                        Showing <strong>{filteredEnquiries.length}</strong> of{' '}
                        <strong>{enquiries.length}</strong> enquiries.
                    </div>
                </div>
            </div>

            {/* Customer Enquiries */}
            <div className="card border-0 shadow-sm">
                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
                        <h5 className="fw-bold mb-0">
                            Customer Enquiries
                        </h5>

                        <button
                            className="btn btn-success"
                            onClick={handleExportCSV}
                            disabled={loading || filteredEnquiries.length === 0}
                        >
                            Export CSV ({filteredEnquiries.length})
                        </button>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" />
                            <p className="mt-2 text-muted">
                                Loading enquiries...
                            </p>
                        </div>
                    ) : enquiries.length === 0 ? (
                        <div className="text-center py-5">
                            <h5>No enquiries found</h5>
                            <p className="text-muted">
                                Customer enquiries will appear here.
                            </p>
                        </div>
                    ) : filteredEnquiries.length === 0 ? (
                        <div className="text-center py-5">
                            <h5>No matching enquiries found</h5>
                            <p className="text-muted">
                                Try changing your search or filters.
                            </p>

                            <button
                                className="btn btn-outline-primary"
                                onClick={clearFilters}
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Customer</th>
                                            <th>Email</th>
                                            <th>Phone</th>
                                            <th>Service</th>
                                            <th>Status</th>
                                            <th>Update Status</th>
                                            <th>Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {paginatedEnquiries.map(item => (
                                            <tr key={item._id}>
                                                <td className="fw-semibold">
                                                    {item.name}
                                                </td>

                                                <td>{item.email}</td>
                                                <td>{item.phone}</td>
                                                <td>{item.service}</td>

                                                <td>
                                                    <span className={`badge ${getStatusClass(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <select
                                                        className="form-select form-select-sm"
                                                        value={item.status}
                                                        disabled={updatingId === item._id}
                                                        onChange={e =>
                                                            handleStatusChange(
                                                                item._id,
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        {statusOptions.map(status => (
                                                            <option key={status} value={status}>
                                                                {status}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    {updatingId === item._id && (
                                                        <small className="text-muted">
                                                            Updating...
                                                        </small>
                                                    )}
                                                </td>

                                                <td>
                                                    {item.createdAt
                                                        ? new Date(item.createdAt).toLocaleDateString()
                                                        : '-'}
                                                </td>

                                                <td>
                                                    <div className="d-flex gap-2">
                                                        <button
                                                            className="btn btn-sm btn-outline-primary"
                                                            onClick={() => handleViewDetails(item._id)}
                                                        >
                                                            View
                                                        </button>

                                                        <button
                                                            className="btn btn-sm btn-outline-warning"
                                                            onClick={() => handleEdit(item)}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            disabled={deletingId === item._id}
                                                            onClick={() => handleDelete(item._id)}
                                                        >
                                                            {deletingId === item._id
                                                                ? 'Deleting...'
                                                                : 'Delete'}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-3">

                                <small className="text-muted">
                                    Page {currentPage} of {totalPages}
                                    {' | '}
                                    Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                                    {' - '}
                                    {Math.min(
                                        currentPage * ITEMS_PER_PAGE,
                                        filteredEnquiries.length
                                    )}
                                    {' of '}
                                    {filteredEnquiries.length} enquiries
                                </small>

                                <nav aria-label="Enquiry pagination">
                                    <ul className="pagination mb-0">

                                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                            <button
                                                className="page-link"
                                                disabled={currentPage === 1}
                                                onClick={() =>
                                                    setCurrentPage(previous => previous - 1)
                                                }
                                            >
                                                Previous
                                            </button>
                                        </li>

                                        {Array.from(
                                            { length: totalPages },
                                            (_, index) => index + 1
                                        ).map(page => (
                                            <li
                                                key={page}
                                                className={`page-item ${currentPage === page ? 'active' : ''}`}
                                            >
                                                <button
                                                    className="page-link"
                                                    onClick={() => setCurrentPage(page)}
                                                >
                                                    {page}
                                                </button>
                                            </li>
                                        ))}

                                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                            <button
                                                className="page-link"
                                                disabled={currentPage === totalPages}
                                                onClick={() =>
                                                    setCurrentPage(previous => previous + 1)
                                                }
                                            >
                                                Next
                                            </button>
                                        </li>

                                    </ul>
                                </nav>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* View Details Modal */}
            {(selectedEnquiry || detailsLoading) && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h5 className="modal-title fw-bold">
                                    Enquiry Details
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setSelectedEnquiry(null)}
                                />
                            </div>

                            <div className="modal-body">
                                {detailsLoading ? (
                                    <div className="text-center py-4">
                                        <div className="spinner-border text-primary" />
                                        <p className="mt-2">
                                            Loading details...
                                        </p>
                                    </div>
                                ) : selectedEnquiry && (
                                    <>
                                        {[
                                            ['Name', selectedEnquiry.name],
                                            ['Email', selectedEnquiry.email],
                                            ['Phone', selectedEnquiry.phone],
                                            ['Property Type', selectedEnquiry.propertyType],
                                            ['Postcode', selectedEnquiry.postcode],
                                            ['Service', selectedEnquiry.service],
                                            ['Status', selectedEnquiry.status],
                                            [
                                                'Created At',
                                                new Date(selectedEnquiry.createdAt).toLocaleString()
                                            ],
                                            ['Message', selectedEnquiry.message || 'No message']
                                        ].map(([label, value]) => (
                                            <div className="mb-3" key={label}>
                                                <strong>{label}:</strong>
                                                <div className="text-muted">
                                                    {value}
                                                </div>
                                            </div>
                                        ))}
                                    </>
                                )}
                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setSelectedEnquiry(null)}
                                >
                                    Close
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* Edit Enquiry Modal */}
            {editingEnquiry && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    role="dialog"
                    aria-modal="true"
                    style={{
                        backgroundColor: 'rgba(0,0,0,0.6)',
                        overflowY: 'auto'
                    }}
                >
                    <div className="modal-dialog modal-dialog-centered modal-lg">
                        <div className="modal-content">

                            <form onSubmit={handleSaveEdit}>

                                <div className="modal-header">
                                    <div>
                                        <h5 className="modal-title fw-bold">
                                            Edit Enquiry
                                        </h5>
                                        <small className="text-muted">
                                            Update customer enquiry information.
                                        </small>
                                    </div>

                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={closeEditModal}
                                        disabled={editLoading}
                                    />
                                </div>

                                <div className="modal-body">

                                    {editError && (
                                        <div className="alert alert-danger">
                                            {editError}
                                        </div>
                                    )}

                                    <div className="row g-3">

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Customer Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                className="form-control"
                                                value={editForm.name}
                                                onChange={handleEditChange}
                                                maxLength={100}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                className="form-control"
                                                value={editForm.email}
                                                onChange={handleEditChange}
                                                maxLength={150}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Phone Number *
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                className="form-control"
                                                value={editForm.phone}
                                                onChange={handleEditChange}
                                                maxLength={20}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Property Type *
                                            </label>
                                            <select
                                                name="propertyType"
                                                className="form-select"
                                                value={editForm.propertyType}
                                                onChange={handleEditChange}
                                                required
                                            >
                                                {propertyOptions.map(option => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Postcode *
                                            </label>
                                            <input
                                                type="text"
                                                name="postcode"
                                                className="form-control"
                                                value={editForm.postcode}
                                                onChange={handleEditChange}
                                                pattern="[0-9]{4}"
                                                maxLength={4}
                                                title="Enter exactly 4 digits."
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Service *
                                            </label>
                                            <select
                                                name="service"
                                                className="form-select"
                                                value={editForm.service}
                                                onChange={handleEditChange}
                                                required
                                            >
                                                {serviceOptions.map(option => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label fw-semibold">
                                                Customer Message
                                            </label>
                                            <textarea
                                                name="message"
                                                className="form-control"
                                                rows="4"
                                                value={editForm.message}
                                                onChange={handleEditChange}
                                                maxLength={2000}
                                                placeholder="Enter customer message..."
                                            />
                                        </div>

                                    </div>

                                    <small className="text-muted d-block mt-3">
                                        * Required fields
                                    </small>

                                </div>

                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={closeEditModal}
                                        disabled={editLoading}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={editLoading}
                                    >
                                        {editLoading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" />
                                                Saving...
                                            </>
                                        ) : (
                                            'Save Changes'
                                        )}
                                    </button>
                                </div>

                            </form>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default AdminDashboard;
