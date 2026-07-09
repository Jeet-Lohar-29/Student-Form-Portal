import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStudentById, getFeedbacks, getDeregistrations } from '../services/api';

const StudentDetails = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [deregistrations, setDeregistrations] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStudentData();
  }, [id]);

  const fetchStudentData = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch student info
      const studentData = await getStudentById(id);
      setStudent(studentData);

      // 2. Fetch associated feedback and deregistration request if student exists
      if (studentData && studentData.regNumber) {
        const allFeedbacks = await getFeedbacks();
        const feedbackData = allFeedbacks.filter(
          (fb) => String(fb.regNumber).trim() === String(studentData.regNumber).trim()
        );
        const sortedFeedbacks = [...feedbackData].sort(
          (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        );
        setFeedbacks(sortedFeedbacks);

        const allDeregistrations = await getDeregistrations();
        const deregisterData = allDeregistrations.filter(
          (dr) => String(dr.regNumber).trim() === String(studentData.regNumber).trim()
        );
        const sortedDeregistrations = [...deregisterData].sort(
          (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        );
        setDeregistrations(sortedDeregistrations);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading student profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="form-container">
        <div className="form-card-wrapper error-details-card">
          <Link to="/students" className="back-link">&larr; Back to Students</Link>
          <div className="alert alert-error">{error}</div>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="form-container">
        <div className="form-card-wrapper error-details-card">
          <Link to="/students" className="back-link">&larr; Back to Students</Link>
          <div className="empty-state">
            <h3>Student profile not found</h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page-container">
      <div className="details-header">
        <Link to="/students" className="back-link">&larr; Back to Student Directory</Link>
        <h2 className="page-title">{student.name}</h2>
        <p className="page-subtitle">Student Enrollment & Form Submission Records</p>
      </div>

      <div className="details-grid">
        {/* Profile Card */}
        <div className="details-card profile-details-card">
          <h3 className="details-section-title">Registration Profile</h3>
          <div className="profile-fields">
            <div className="profile-field">
              <span className="field-label">Student Name:</span>
              <span className="field-value">{student.name}</span>
            </div>
            <div className="profile-field">
              <span className="field-label">Registration Number:</span>
              <span className="field-value font-mono"><strong>{student.regNumber}</strong></span>
            </div>
            <div className="profile-field">
              <span className="field-label">Department:</span>
              <span className="field-value">{student.department}</span>
            </div>
            <div className="profile-field">
              <span className="field-label">Semester:</span>
              <span className="field-value">{student.semester}</span>
            </div>
            <div className="profile-field">
              <span className="field-label">Email Address:</span>
              <span className="field-value">{student.email}</span>
            </div>
            <div className="profile-field">
              <span className="field-label">Phone Number:</span>
              <span className="field-value">{student.phone}</span>
            </div>
            <div className="profile-field">
              <span className="field-label">Enrollment Date:</span>
              <span className="field-value">
                {student.enrollmentDate ? new Date(student.enrollmentDate).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Right side activity: Feedback & Deregistration */}
        <div className="details-activity-wrapper">
          {/* Feedback Section */}
          <div className="details-card activity-card">
            <h3 className="details-section-title">Submitted Feedback Logs</h3>
            {feedbacks.length === 0 ? (
              <p className="empty-activity-text">No feedback forms submitted by this student.</p>
            ) : (
              <div className="activity-list">
                {feedbacks.map((fb) => (
                  <div key={fb.id} className="activity-item feedback-item">
                    <div className="activity-item-header">
                      <span className="activity-subject"><strong>{fb.subject}</strong></span>
                      <span className="badge badge-rating">Rating: {fb.rating}/5</span>
                    </div>
                    <p className="activity-meta">Faculty: {fb.facultyName}</p>
                    <p className="activity-comments">"{fb.comments}"</p>
                    <span className="activity-date">
                      {fb.createdAt ? new Date(fb.createdAt).toLocaleDateString() : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Deregistration Section */}
          <div className="details-card activity-card">
            <h3 className="details-section-title">Deregistration Status</h3>
            {deregistrations.length === 0 ? (
              <p className="empty-activity-text">No active deregistration requests found.</p>
            ) : (
              <div className="activity-list">
                {deregistrations.map((dr) => (
                  <div key={dr.id} className="activity-item deregister-item">
                    <div className="activity-item-header">
                      <span className="activity-subject status-pending">⚠️ Deregistration Request Pending</span>
                    </div>
                    <div className="profile-field mini-field">
                      <span className="field-label">Reason:</span>
                      <span className="field-value">"{dr.reason}"</span>
                    </div>
                    <div className="profile-field mini-field">
                      <span className="field-label">Application Date:</span>
                      <span className="field-value">
                        {dr.applicationDate ? new Date(dr.applicationDate).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                    <span className="activity-date">
                      Submitted: {dr.createdAt ? new Date(dr.createdAt).toLocaleDateString() : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
