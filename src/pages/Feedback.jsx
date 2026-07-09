import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { submitFeedback, verifyStudent, getFeedbacks } from '../services/api';

const Feedback = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    regNumber: '',
    facultyName: '',
    subject: '',
    rating: '',
    comments: '',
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

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student Name is required';
    }

    if (!formData.regNumber.trim()) {
      newErrors.regNumber = 'Registration Number is required';
    } else if (!/^[a-zA-Z0-9]+$/.test(formData.regNumber)) {
      newErrors.regNumber = 'Registration Number must be alphanumeric';
    }

    if (!formData.facultyName.trim()) {
      newErrors.facultyName = 'Faculty Name is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.rating) {
      newErrors.rating = 'Please select a rating';
    }

    if (!formData.comments.trim()) {
      newErrors.comments = 'Comments are required';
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

      // 1. Verify student exists in registrations database
      const student = await verifyStudent(regNumber);

      if (!student) {
        setErrors({ regNumber: 'Student is not registered.' });
        setApiError('Student is not registered.');
        setIsSubmitting(false);
        return;
      }

      const isMatched = student.name.trim().toLowerCase() === enteredName.toLowerCase();

      if (!isMatched) {
        setErrors({ studentName: 'Registration Number and Student Name do not match.' });
        setApiError('Registration Number and Student Name do not match.');
        setIsSubmitting(false);
        return;
      }

      // 2. Prevent duplicate feedback (checks exact match)
      const allFeedback = await getFeedbacks();
      const isDuplicateFeedback = allFeedback.some(
        (fb) => String(fb.regNumber).trim() === String(regNumber).trim()
      );

      if (isDuplicateFeedback) {
        setErrors({ regNumber: 'Feedback already submitted.' });
        setApiError('Feedback already submitted. Do not create another feedback entry.');
        setIsSubmitting(false);
        return;
      }

      const payload = {
        regNumber: regNumber,
        studentName: student.name, // Save standardized name from registration database
        facultyName: formData.facultyName.trim(),
        subject: formData.subject.trim(),
        rating: parseInt(formData.rating, 10),
        comments: formData.comments.trim(),
        createdAt: new Date().toISOString(),
      };
      
      await submitFeedback(payload);
      
      navigate('/success', { 
        state: { 
          formName: 'Feedback Form', 
          message: 'Thank you! Your feedback has been successfully submitted and stored.' 
        } 
      });
    } catch (error) {
      setApiError(error.message || 'Failed to submit feedback. Please verify server connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card-wrapper">
        <div className="form-header">
          <Link to="/" className="back-link">&larr; Back to Home</Link>
          <h2 className="form-title">Course & Faculty Feedback</h2>
          <p className="form-subtitle">Submit honest feedback regarding your courses or faculty members.</p>
        </div>

        {apiError && (
          <div className="alert alert-error">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="portal-form">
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
            <label htmlFor="facultyName">Faculty Name</label>
            <input
              type="text"
              id="facultyName"
              name="facultyName"
              value={formData.facultyName}
              onChange={handleChange}
              placeholder="e.g. Dr. Robert Smith"
              className={errors.facultyName ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.facultyName && <span className="error-message">{errors.facultyName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Advanced Algorithms"
              className={errors.subject ? 'input-error' : ''}
              disabled={isSubmitting}
            />
            {errors.subject && <span className="error-message">{errors.subject}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (1 to 5)</label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className={errors.rating ? 'input-error' : ''}
              disabled={isSubmitting}
            >
              <option value="">Select a rating</option>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very Good</option>
              <option value="5">5 - Excellent</option>
            </select>
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="comments">Comments</label>
            <textarea
              id="comments"
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Share details about your learning experience..."
              rows="4"
              className={errors.comments ? 'input-error' : ''}
              disabled={isSubmitting}
            ></textarea>
            {errors.comments && <span className="error-message">{errors.comments}</span>}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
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

export default Feedback;
