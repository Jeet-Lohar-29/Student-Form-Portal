import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { submitDeregistration, verifyStudent, getDeregistrations } from '../services/api';

const Deregistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    regNumber: '',
    studentName: '',
    department: '',
    reason: '',
    applicationDate: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.regNumber.trim()) {
      newErrors.regNumber = 'Registration Number is required';
    } else if (!/^[a-zA-Z0-9]+$/.test(formData.regNumber)) {
      newErrors.regNumber = 'Registration Number must be alphanumeric';
    }

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student Name is required';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Reason for deregistration is required';
    }

    if (!formData.applicationDate) {
      newErrors.applicationDate = 'Application Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const regNumber = formData.regNumber.trim();
      const enteredName = formData.studentName.trim();
      const enteredDept = formData.department.trim();

      // 1. Verify student exists in registrations database
      const student = await verifyStudent(regNumber);

      if (!student) {
        setErrors({ regNumber: 'Student does not exist.' });
        setApiError('Student does not exist. Cannot submit deregistration request.');
        setIsSubmitting(false);
        return;
      }

      const isNameMatched = student.name.trim().toLowerCase() === enteredName.toLowerCase();
      const isDeptMatched = (student.department || '').trim().toLowerCase() === enteredDept.toLowerCase();
      const isMatched = isNameMatched && isDeptMatched;

      if (!isMatched) {
        setErrors({ studentName: 'Registration Number and Student Name do not match.' });
        setApiError('Registration Number and Student Name do not match.');
        setIsSubmitting(false);
        return;
      }

      // 2. Prevent duplicate request (checks exact match locally)
      const allDeregistrations = await getDeregistrations();
      const isDuplicateRequest = allDeregistrations.some(
        (dr) => String(dr.regNumber).trim() === String(regNumber).trim()
      );

      if (isDuplicateRequest) {
        setErrors({ regNumber: 'Deregistration application already submitted.' });
        setApiError('Deregistration request already submitted. Prevent duplicate requests.');
        setIsSubmitting(false);
        return;
      }

      const payload = {
        regNumber: regNumber,
        studentName: student.name, // Save standardized name
        department: student.department, // Save standardized department
        reason: formData.reason.trim(),
        applicationDate: formData.applicationDate,
        createdAt: new Date().toISOString(),
      };
      
      await submitDeregistration(payload);
      
      navigate('/success', { 
        state: { 
          formName: 'Deregistration Form', 
          message: 'Your deregistration application has been successfully received and submitted.' 
        } 
      });
    } catch (error) {
      setApiError(error.message || 'Failed to submit deregistration application. Please verify server connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card-wrapper">
        <div className="form-header">
          <Link to="/" className="back-link">&larr; Back to Home</Link>
          <h2 className="form-title">Deregistration Application</h2>
          <p className="form-subtitle">Submit an official request to withdraw a student registration from the portal.</p>
        </div>

        {apiError && (
          <div className="alert alert-error">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="portal-form">
          <div className="form-group">
            <label htmlFor="regNumber">Registration Number</label>
            <input
              type="text"
              id="regNumber"
              name="regNumber"
              value={formData.regNumber}
              onChange={handleChange}
              placeholder="e.g. REG12345"
              className={errors.regNumber ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.regNumber && <span className="error-message">{errors.regNumber}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={errors.studentName ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.studentName && <span className="error-message">{errors.studentName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
              className={errors.department ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.department && <span className="error-message">{errors.department}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="applicationDate">Application Date</label>
            <input
              type="date"
              id="applicationDate"
              name="applicationDate"
              value={formData.applicationDate}
              onChange={handleChange}
              className={errors.applicationDate ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.applicationDate && <span className="error-message">{errors.applicationDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reason">Reason for Deregistration</label>
            <textarea
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Please describe why you are requesting deregistration..."
              rows="4"
              className={errors.reason ? 'input-error' : ''}
              disabled={isSubmitting}
            ></textarea>
            {errors.reason && <span className="error-message">{errors.reason}</span>}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
            <Link to="/" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Deregistration;
