import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FormCard from '../components/FormCard';
import { useAuth } from '../context/AuthContext';
import { getStudents, getFeedbacks, getDeregistrations } from '../services/api';

const Home = () => {
  const { user } = useAuth();
  
  // Dashboard states
  const [counts, setCounts] = useState({ students: 0, feedbacks: 0, deregistrations: 0 });
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentFeedbacks, setRecentFeedbacks] = useState([]);
  const [recentDeregistrations, setRecentDeregistrations] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardMetrics();
  }, []);

  const fetchDashboardMetrics = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch all collections in parallel
      const [studentsList, feedbacksList, deregistrationsList] = await Promise.all([
        getStudents(),
        getFeedbacks(),
        getDeregistrations(),
      ]);

      // Set counts
      setCounts({
        students: studentsList.length,
        feedbacks: feedbacksList.length,
        deregistrations: deregistrationsList.length,
      });

      // Sort and slice the last 5 records (most recent first)
      const sortedStudents = [...studentsList]
        .sort((a, b) => new Date(b.enrollmentDate || 0) - new Date(a.enrollmentDate || 0))
        .slice(0, 5);
      
      const sortedFeedbacks = [...feedbacksList]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5);

      const sortedDeregistrations = [...deregistrationsList]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5);

      setRecentStudents(sortedStudents);
      setRecentFeedbacks(sortedFeedbacks);
      setRecentDeregistrations(sortedDeregistrations);
    } catch (err) {
      setError(err.message);
    } fill:
    setLoading(false);
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="home-title">Student Forms Portal</h1>
        <p className="home-welcome">
          Welcome back, <strong>{user?.userName || 'User'}</strong> ({user?.role || 'Guest'})
        </p>
        <p className="home-subtitle">Manage different student-related forms from one place.</p>
      </header>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Metrics Dashboard Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">🎓</div>
          <div className="metric-content">
            <span className="metric-label">Total Registered Students</span>
            <h3 className="metric-value">{counts.students}</h3>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">💬</div>
          <div className="metric-content">
            <span className="metric-label">Total Feedback Submitted</span>
            <h3 className="metric-value">{counts.feedbacks}</h3>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">📝</div>
          <div className="metric-content">
            <span className="metric-label">Deregistration Applications</span>
            <h3 className="metric-value">{counts.deregistrations}</h3>
          </div>
        </div>
      </div>

      {/* Core Form Card Actions */}
      <div className="cards-grid">
        <FormCard
          title="Registration Form"
          description="Register a new student into the portal."
          linkTo="/registration"
          buttonText="Open Registration Form"
        />
        <FormCard
          title="Feedback Form"
          description="Submit feedback regarding courses or faculty."
          linkTo="/feedback"
          buttonText="Open Feedback Form"
        />
        <FormCard
          title="Deregistration Form"
          description="Submit an application for deregistration."
          linkTo="/deregistration"
          buttonText="Open Deregistration Form"
        />
      </div>

      {/* Recent Activity Sections */}
      {loading ? (
        <div className="loading-state dashboard-loading">
          <div className="spinner"></div>
          <p>Loading dashboard activity...</p>
        </div>
      ) : (
        <div className="dashboard-activity-container">
          {/* Recent Registrations Table */}
          <div className="activity-section">
            <div className="section-header">
              <h3 className="section-title font-sans">Recent Registrations</h3>
              <Link to="/students" className="view-all-link">View All Directory &rarr;</Link>
            </div>
            {recentStudents.length === 0 ? (
              <div className="empty-activity-box">
                <p>No registered students found. Register your first student.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="student-table mini-table">
                  <thead>
                    <tr>
                      <th>Reg. No</th>
                      <th>Name</th>
                      <th>Dept</th>
                      <th>Sem</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentStudents.map((st) => (
                      <tr key={st.id}>
                        <td><strong>{st.regNumber}</strong></td>
                        <td>{st.name}</td>
                        <td>{st.department}</td>
                        <td>{st.semester}</td>
                        <td>{st.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="activity-row-grid">
            {/* Recent Feedback Logs */}
            <div className="activity-section">
              <h3 className="section-title">Recent Feedback</h3>
              {recentFeedbacks.length === 0 ? (
                <div className="empty-activity-box">
                  <p>No feedback available.</p>
                </div>
              ) : (
                <div className="activity-list mini-list">
                  {recentFeedbacks.map((fb) => (
                    <div key={fb.id} className="activity-item feedback-item mini-item">
                      <div className="activity-item-header">
                        <span className="activity-subject font-sans">{fb.studentName}</span>
                        <span className="badge badge-rating">Rating: {fb.rating}/5</span>
                      </div>
                      <p className="activity-meta">
                        Subject: {fb.subject} (Faculty: {fb.facultyName}) | Reg Number: <strong>{fb.regNumber}</strong>
                      </p>
                      <p className="activity-comments">"{fb.comments.substring(0, 80)}{fb.comments.length > 80 ? '...' : ''}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Deregistration Logs */}
            <div className="activity-section">
              <h3 className="section-title">Recent Deregistration Requests</h3>
              {recentDeregistrations.length === 0 ? (
                <div className="empty-activity-box">
                  <p>No deregistration requests.</p>
                </div>
              ) : (
                <div className="activity-list mini-list">
                  {recentDeregistrations.map((dr) => (
                    <div key={dr.id} className="activity-item deregister-item mini-item">
                      <div className="activity-item-header">
                        <span className="activity-subject font-sans">{dr.studentName}</span>
                        <span className="badge badge-pending">Pending</span>
                      </div>
                      <p className="activity-meta">
                        Reg Number: <strong>{dr.regNumber}</strong> | Date Applied: {dr.applicationDate ? new Date(dr.applicationDate + 'T00:00:00').toLocaleDateString() : 'N/A'}
                      </p>
                      <p className="activity-comments">Reason: "{dr.reason.substring(0, 80)}{dr.reason.length > 80 ? '...' : ''}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
