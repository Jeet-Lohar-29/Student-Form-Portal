import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerStudent, getStudentByRegistrationNumber, getStudents } from '../services/api';

const Registration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    regNumber: '',
    name: '',
    department: '',
    semester: '',
    email: '',
    phone: '',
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
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Registration Number Validation (Required, alphanumeric)
    const trimmedReg = formData.regNumber.trim();
    if (!trimmedReg) {
      newErrors.regNumber = 'Registration Number is required';
    } else if (!/^[a-zA-Z0-9]+$/.test(trimmedReg)) {
      newErrors.regNumber = 'Registration Number must be alphanumeric';
    }

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = 'Student Name is required';
    }

    // Department Validation
    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    // Semester Validation
    if (!formData.semester.trim()) {
      newErrors.semester = 'Semester is required';
    }

    // Email Validation
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone Number Validation (10 digits)
    const trimmedPhone = formData.phone.trim();
    if (!trimmedPhone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(trimmedPhone.replace(/[- ]/g, ''))) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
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
      // Trim all inputs before processing
      const regNoToCheck = formData.regNumber.trim();
      const emailToCheck = formData.email.trim().toLowerCase();
      const phoneToCheck = formData.phone.trim().replace(/[- ]/g, '');

      // Fetch all registered students to perform robust, case-insensitive checks
      const allStudents = await getStudents();

      const duplicates = {};

      const duplicateReg = allStudents.find(
        (st) => (st.regNumber || '').trim().toLowerCase() === regNoToCheck.toLowerCase()
      );
      const duplicateEmail = allStudents.find(
        (st) => (st.email || '').trim().toLowerCase() === emailToCheck
      );
      const duplicatePhone = allStudents.find(
        (st) => (st.phone || '').trim().replace(/[- ]/g, '') === phoneToCheck
      );

      if (duplicateReg) {
        duplicates.regNumber = 'Registration Number already exists.';
      }
      if (duplicateEmail) {
        duplicates.email = 'Email address already exists.';
      }
      if (duplicatePhone) {
        duplicates.phone = 'Phone number already exists.';
      }

      if (Object.keys(duplicates).length > 0) {
        setErrors(duplicates);
        setApiError('Duplicate records found. Registration Number, Email, and Phone must be unique.');
        setIsSubmitting(false);
        return;
      }

      // Safe to insert: generate consistent object schema
      const payload = {
        regNumber: regNoToCheck,
        name: formData.name.trim(),
        department: formData.department.trim(),
        semester: formData.semester.trim(),
        email: emailToCheck,
        phone: phoneToCheck,
        enrollmentDate: new Date().toISOString().split('T')[0], // yyyy-mm-dd format
      };
      
      await registerStudent(payload);
      
      // Navigate to success page
      navigate('/success', { 
        state: { 
          formName: 'Registration Form', 
          message: 'The student registration has been successfully recorded in the portal.' 
        } 
      });
    } catch (error) {
      setApiError(error.message || 'Failed to submit registration. Please verify server connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card-wrapper">
        <div className="form-header">
          <Link to="/" className="back-link">&larr; Back to Home</Link>
          <h2 className="form-title">Student Registration</h2>
          <p className="form-subtitle">Register a new student into the portal database.</p>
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
            <label htmlFor="name">Student Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={errors.name ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-row">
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
              <label htmlFor="semester">Semester</label>
              <input
                type="text"
                id="semester"
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                placeholder="e.g. 5th"
                className={errors.semester ? 'input-error' : ''}
                disabled={isSubmitting}
              />
              {errors.semester && <span className="error-message">{errors.semester}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. johndoe@example.com"
              className={errors.email ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. 9876543210"
              className={errors.phone ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Registering...' : 'Register Student'}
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

export default Registration;
