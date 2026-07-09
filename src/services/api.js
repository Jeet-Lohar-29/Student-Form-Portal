import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper to intercept and format errors (e.g., when JSON Server is OFF)
const handleApiError = (error, defaultMessage) => {
  console.error(defaultMessage, error);
  if (!error.response && error.request) {
    throw new Error('Unable to connect to server. Please start JSON Server: npm run server');
  }
  throw new Error(error.response?.data?.message || defaultMessage);
};

// ==========================================
// Authentication APIs
// ==========================================

export const signup = async (userData) => {
  try {
    const trimmedEmail = (userData.email || '').trim();
    const existingUsers = await api.get(`/users?email=${encodeURIComponent(trimmedEmail)}`);
    if (existingUsers.data && existingUsers.data.length > 0) {
      throw { response: { data: { message: 'Email address already registered' } } };
    }
    const response = await api.post('/users', {
      ...userData,
      email: trimmedEmail,
    });
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to create account. Please try again.');
  }
};

export const login = async (email, password) => {
  try {
    const trimmedEmail = (email || '').trim();
    const response = await api.get(`/users?email=${encodeURIComponent(trimmedEmail)}`);
    const users = response.data;
    if (users.length === 0 || users[0].password !== password) {
      throw new Error('Invalid Email or Password.');
    }
    return users[0];
  } catch (error) {
    if (error.message === 'Invalid Email or Password.') {
      throw error;
    }
    return handleApiError(error, 'Failed to login. Please try again.');
  }
};

// ==========================================
// Student Registration APIs
// ==========================================

export const registerStudent = async (studentData) => {
  try {
    const response = await api.post('/registrations', studentData);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to register student.');
  }
};

export const getStudents = async () => {
  try {
    const response = await api.get('/registrations');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to fetch registered students.');
  }
};

export const getStudentById = async (id) => {
  try {
    const response = await api.get(`/registrations/${id}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to fetch student details.');
  }
};

export const getStudentByRegistrationNumber = async (regNumber) => {
  try {
    const response = await api.get('/registrations');
    const matched = response.data.filter(
      (student) => String(student.regNumber).trim() === String(regNumber).trim()
    );
    return matched;
  } catch (error) {
    return handleApiError(error, 'Failed to verify registration number.');
  }
};

export const verifyStudent = async (regNumber) => {
  try {
    const response = await api.get('/registrations');
    const matched = response.data.find(
      (student) => String(student.regNumber).trim() === String(regNumber).trim()
    );
    return matched || null;
  } catch (error) {
    return handleApiError(error, 'Failed to verify student.');
  }
};

export const getStudentByEmail = async (email) => {
  try {
    const trimmedEmail = (email || '').trim();
    const response = await api.get(`/registrations?email=${encodeURIComponent(trimmedEmail)}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to verify email uniqueness.');
  }
};

export const getStudentByPhone = async (phone) => {
  try {
    const trimmedPhone = (phone || '').trim();
    const response = await api.get(`/registrations?phone=${encodeURIComponent(trimmedPhone)}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to verify phone uniqueness.');
  }
};

export const updateStudent = async (id, studentData) => {
  try {
    const response = await api.put(`/registrations/${id}`, studentData);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to update student profile.');
  }
};

export const deleteStudent = async (id) => {
  try {
    const response = await api.delete(`/registrations/${id}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to delete student record.');
  }
};

// ==========================================
// Feedback APIs
// ==========================================

export const submitFeedback = async (feedbackData) => {
  try {
    const response = await api.post('/feedbacks', feedbackData);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to submit feedback.');
  }
};

export const getFeedbackByRegNumber = async (regNumber) => {
  try {
    const trimmedReg = (regNumber || '').trim();
    const response = await api.get(`/feedbacks?regNumber=${encodeURIComponent(trimmedReg)}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to fetch student feedback records.');
  }
};

export const getFeedbacks = async () => {
  try {
    const response = await api.get('/feedbacks');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to fetch feedback logs.');
  }
};

// ==========================================
// Deregistration APIs
// ==========================================

export const submitDeregistration = async (deregistrationData) => {
  try {
    const response = await api.post('/deregistrations', deregistrationData);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to submit deregistration application.');
  }
};

export const getDeregistrationByRegNumber = async (regNumber) => {
  try {
    const trimmedReg = (regNumber || '').trim();
    const response = await api.get(`/deregistrations?regNumber=${encodeURIComponent(trimmedReg)}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to check deregistration requests.');
  }
};

export const getDeregistrations = async () => {
  try {
    const response = await api.get('/deregistrations');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Failed to fetch deregistration records.');
  }
};

export default {
  signup,
  login,
  registerStudent,
  getStudents,
  getStudentById,
  getStudentByRegistrationNumber,
  verifyStudent,
  getStudentByEmail,
  getStudentByPhone,
  updateStudent,
  deleteStudent,
  submitFeedback,
  getFeedbackByRegNumber,
  getFeedbacks,
  submitDeregistration,
  getDeregistrationByRegNumber,
  getDeregistrations,
};
