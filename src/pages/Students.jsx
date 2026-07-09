import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getStudents, deleteStudent, updateStudent } from '../services/api';
import CustomModal from '../components/CustomModal';

const Students = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Pagination States
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  // Edit State
  const [editingStudent, setEditingStudent] = useState(null);
  const [editFormData, setEditFormData] = useState({
    department: '',
    semester: '',
    phone: '',
    email: '',
  });
  const [editErrors, setEditErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  // Delete Modal State
  const [deletingStudentId, setDeletingStudentId] = useState(null);
  const [deletingStudentName, setDeletingStudentName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } fill:
    setLoading(false);
  };

  // Search filter - queries all fields simultaneously (case-insensitive substring)
  const filteredStudents = students.filter((student) => {
    const term = searchTerm.trim().toLowerCase();
    return (
      (student.regNumber || '').trim().toLowerCase().includes(term) ||
      (student.name || '').trim().toLowerCase().includes(term) ||
      (student.department || '').trim().toLowerCase().includes(term) ||
      (student.email || '').trim().toLowerCase().includes(term)
    );
  });

  // Pagination calculation
  const totalPages = Math.ceil(filteredStudents.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredStudents.slice(indexOfFirstRecord, indexOfLastRecord);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  // Delete Action Flow
  const openDeleteModal = (e, id, name) => {
    e.stopPropagation(); // Prevent row click details navigation
    setDeletingStudentId(id);
    setDeletingStudentName(name);
  };

  const closeDeleteModal = () => {
    setDeletingStudentId(null);
    setDeletingStudentName('');
  };

  const handleConfirmDelete = async () => {
    if (!deletingStudentId) return;
    setIsDeleting(true);
    try {
      await deleteStudent(deletingStudentId);
      closeDeleteModal();
      fetchStudents();
    } catch (err) {
      setError(err.message);
      closeDeleteModal();
    } finally {
      setIsDeleting(false);
    }
  };

  // Edit Action Flow
  const startEdit = (e, student) => {
    e.stopPropagation(); // Prevent row click details navigation
    setEditingStudent(student);
    setEditFormData({
      department: student.department || '',
      semester: student.semester || '',
      phone: student.phone || '',
      email: student.email || '',
    });
    setEditErrors({});
  };

  const cancelEdit = () => {
    setEditingStudent(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: value,
    });
    if (editErrors[name]) {
      setEditErrors({
        ...editErrors,
        [name]: '',
      });
    }
  };

  const validateEdit = () => {
    const errors = {};
    if (!editFormData.department.trim()) errors.department = 'Department is required';
    if (!editFormData.semester.trim()) errors.semester = 'Semester is required';
    
    if (!editFormData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editFormData.email.trim())) {
      errors.email = 'Invalid email address';
    }

    if (!editFormData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(editFormData.phone.trim().replace(/[- ]/g, ''))) {
      errors.phone = 'Phone number must be exactly 10 digits';
    }

    setEditErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!validateEdit()) return;

    setIsSaving(true);
    try {
      const updatedPayload = {
        ...editingStudent,
        department: editFormData.department.trim(),
        semester: editFormData.semester.trim(),
        phone: editFormData.phone.trim().replace(/[- ]/g, ''),
        email: editFormData.email.trim().toLowerCase(),
        // regNumber is immutable and preserved exactly as registered
      };

      await updateStudent(editingStudent.id, updatedPayload);
      setEditingStudent(null);
      fetchStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRowClick = (id) => {
    navigate(`/students/${id}`);
  };

  return (
    <div className="students-page-container">
      <div className="students-header">
        <div>
          <h2 className="page-title">Registered Students</h2>
          <p className="page-subtitle">View, search, edit, and delete student records.</p>
        </div>
        <Link to="/registration" className="btn btn-primary">
          Register New Student
        </Link>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Edit Form Modal/Panel */}
      {editingStudent && (
        <div className="modal-backdrop">
          <div className="modal-card form-card-wrapper edit-modal-card">
            <h3 className="modal-title">Edit Student Profile</h3>
            <p className="modal-subtitle">
              Registration Number: <strong>{editingStudent.regNumber}</strong> (Immutable)
            </p>
            
            <form onSubmit={handleSaveEdit} className="portal-form edit-form">
              <div className="form-group">
                <label>Department</label>
                <input
                  type="text"
                  name="department"
                  value={editFormData.department}
                  onChange={handleEditChange}
                  className={editErrors.department ? 'input-error' : ''}
                  disabled={isSaving}
                />
                {editErrors.department && <span className="error-message">{editErrors.department}</span>}
              </div>

              <div className="form-group">
                <label>Semester</label>
                <input
                  type="text"
                  name="semester"
                  value={editFormData.semester}
                  onChange={handleEditChange}
                  className={editErrors.semester ? 'input-error' : ''}
                  disabled={isSaving}
                />
                {editErrors.semester && <span className="error-message">{editErrors.semester}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={editFormData.email}
                  onChange={handleEditChange}
                  className={editErrors.email ? 'input-error' : ''}
                  disabled={isSaving}
                />
                {editErrors.email && <span className="error-message">{editErrors.email}</span>}
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={editFormData.phone}
                  onChange={handleEditChange}
                  className={editErrors.phone ? 'input-error' : ''}
                  disabled={isSaving}
                />
                {editErrors.phone && <span className="error-message">{editErrors.phone}</span>}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" onClick={cancelEdit} className="btn btn-secondary" disabled={isSaving}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <CustomModal
        isOpen={!!deletingStudentId}
        title="Confirm Student Deletion"
        message={`Are you sure you want to permanently delete the student record for "${deletingStudentName}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={closeDeleteModal}
      />

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by registration no, name, department, or email..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
          disabled={loading}
        />
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading student directory...</p>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📁</div>
          <h3>No students found</h3>
          <p>
            {searchTerm
              ? 'No registered records match your search criteria.'
              : 'Register your first student to get started.'}
          </p>
          {!searchTerm && (
            <Link to="/registration" className="btn btn-primary empty-btn">
              Register Student
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Reg. Number</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date Registered</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.map((student) => (
                  <tr 
                    key={student.id} 
                    onClick={() => handleRowClick(student.id)}
                    className="clickable-row"
                    title="Click to view details"
                  >
                    <td><strong>{student.regNumber}</strong></td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>
                      {student.enrollmentDate 
                        ? new Date(student.enrollmentDate + 'T00:00:00').toLocaleDateString() 
                        : 'N/A'}
                    </td>
                    <td className="table-actions">
                      <button
                        onClick={(e) => startEdit(e, student)}
                        className="btn-text btn-edit"
                        title="Edit Student"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => openDeleteModal(e, student.id, student.name)}
                        className="btn-text btn-delete"
                        title="Delete Student"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination-wrapper">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-secondary btn-pagination"
              >
                &larr; Prev
              </button>
              <span className="pagination-text">
                Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({filteredStudents.length} total students)
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-secondary btn-pagination"
              >
                Next &rarr;
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Students;
