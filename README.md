# 🎓 Student Forms Portal

A modern **Student Forms Portal** built using **React.js**, **Vite**, **React Router DOM**, **Axios**, and **JSON Server REST API**. The application provides a complete student management workflow with authentication, registration, feedback submission, deregistration requests, and student record management.

The project demonstrates **CRUD operations**, **REST API integration**, **routing**, **authentication**, **form validation**, and **state management** in a clean and responsive user interface.

---

# 📖 Table of Contents

- Overview
- Features
- Tech Stack
- Project Structure
- Screenshots
- Installation
- Running the Project
- REST API Endpoints
- Application Flow
- Validation Rules
- Folder Structure
- Future Enhancements
- Learning Outcomes
- Author
- License

---

# 📌 Overview

Student Forms Portal is a frontend application that communicates with a JSON Server backend using REST APIs.

It allows users to:

- Create an account
- Login securely
- Register students
- Submit feedback
- Submit deregistration requests
- View all registered students
- Search students
- Edit student details
- Delete students
- View individual student profiles
- View feedback history
- View deregistration history

All data is stored locally using **JSON Server**, making it an excellent project for learning frontend-backend integration.

---

# ✨ Features

## 🔐 Authentication

- User Signup
- User Login
- Logout
- Protected Routes
- Local Storage Authentication
- Dynamic Navbar based on Login Status

---

## 👨‍🎓 Student Registration

- Register New Student
- Registration Number Validation
- Email Validation
- Phone Validation
- Duplicate Prevention
- Automatic Enrollment Date
- REST API POST Request

---

## 📝 Feedback Form

- Submit Course Feedback
- Student Verification
- Registration Number Verification
- Student Name Verification
- Duplicate Feedback Prevention
- Rating System (1-5)

---

## 📄 Deregistration Form

- Student Verification
- Department Verification
- Registration Number Validation
- Duplicate Request Prevention
- Reason Submission
- Application Date

---

## 📚 Student Directory

- View All Students
- Search Students
- Edit Student Information
- Delete Student
- Pagination
- Student Profile Page

---

## 📊 Student Profile

Displays

- Student Details
- Registration Information
- Submitted Feedback
- Deregistration Requests

---

## 🛡 Validation

- Required Fields
- Duplicate Registration Number Check
- Duplicate Email Check
- Duplicate Phone Number Check
- Feedback Already Submitted Check
- Deregistration Already Submitted Check
- Registration Number Exists Check
- Student Name Match Check
- Department Match Check

---

## 📱 Responsive UI

- Desktop
- Tablet
- Mobile Friendly

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- React Router DOM
- Axios
- CSS3

## Backend

- JSON Server

## API

- REST API

## Authentication

- React Context API
- Local Storage

---

# 📂 Project Structure

```
Student-Forms-Portal/
│
├── public/
│
├── src/
│   ├── api/
│   │      api.js
│   │
│   ├── components/
│   │      Navbar.jsx
│   │      ProtectedRoute.jsx
│   │      FormCard.jsx
│   │
│   ├── context/
│   │      AuthContext.jsx
│   │
│   ├── pages/
│   │      Home.jsx
│   │      Login.jsx
│   │      Signup.jsx
│   │      Registration.jsx
│   │      Feedback.jsx
│   │      Deregistration.jsx
│   │      Students.jsx
│   │      StudentDetails.jsx
│   │      Success.jsx
│   │
│   ├── utils/
│   │      auth.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── db.json
├── package.json
├── vite.config.js
└── README.md
```

---

# 📸 Screenshots

Add screenshots here.

Example:

```
screenshots/

Home.png

Login.png

Signup.png

Registration.png

Feedback.png

Deregistration.png

Students.png

StudentDetails.png
```

---

# ⚙ Installation

Clone the repository

```bash
git clone https://github.com/Jeet-Lohar-29/Student-Form-Portal.git
```

Go inside the project

```bash
cd Student-Form-Portal
```

Install dependencies

```bash
npm install
```

---

# ▶ Running the Project

## Start React Application

```bash
npm run dev
```

Runs on

```
http://localhost:5173
```

---

## Start JSON Server

```bash
npm run server
```

Runs on

```
http://localhost:3001
```

---

# 🌐 REST API Endpoints

## Authentication

```
POST /users
```

Create User

```
GET /users
```

Login User

---

## Registration

```
GET /registrations
```

Get Students

```
POST /registrations
```

Register Student

```
PUT /registrations/:id
```

Update Student

```
DELETE /registrations/:id
```

Delete Student

---

## Feedback

```
GET /feedbacks
```

```
POST /feedbacks
```

---

## Deregistration

```
GET /deregistrations
```

```
POST /deregistrations
```

---

# 🔄 Application Workflow

```
User Signup
        │
        ▼
User Login
        │
        ▼
Protected Home
        │
 ┌──────┼─────────────┐
 ▼      ▼             ▼
Registration     Feedback     Deregistration
 │               │             │
 ▼               ▼             ▼
Store Student    Verify Student
                 │
                 ▼
             Submit Form
```

---

# ✅ Validation Rules

## Signup

- Name Required
- Email Required
- Password Required
- Confirm Password Match

---

## Registration

- Registration Number Required
- Registration Number Unique
- Student Name Required
- Department Required
- Semester Required
- Email Required
- Email Unique
- Phone Required
- Phone Unique

---

## Feedback

- Registration Number Exists
- Student Name Matches Registration
- One Feedback Per Student
- Rating Required

---

## Deregistration

- Registration Number Exists
- Student Name Matches Registration
- Department Matches Registration
- One Deregistration Request Only

---

# 📂 Database Structure

```json
{
  "users": [],
  "registrations": [],
  "feedbacks": [],
  "deregistrations": []
}
```

---

# 🚀 Future Enhancements

- JWT Authentication
- Password Encryption
- Admin Dashboard
- Faculty Dashboard
- Email Notifications
- Approval Workflow
- Charts & Analytics
- Export to Excel
- Export to PDF
- Dark / Light Mode
- Profile Picture Upload
- Cloud Database Integration
- Spring Boot Backend
- MySQL Database
- Role Based Access Control

---

# 📚 Learning Outcomes

This project demonstrates:

- React Fundamentals
- React Hooks
- Component Architecture
- React Router DOM
- Protected Routes
- REST API Integration
- Axios
- JSON Server
- CRUD Operations
- Authentication
- Context API
- Form Validation
- State Management
- Search Functionality
- Pagination
- Responsive Design
- Error Handling
- Local Storage
- Clean Project Structure

---

# 👨‍💻 Author

**Jeet Lohar**

B.Tech Computer Science & Engineering  
Lovely Professional University

### GitHub

https://github.com/Jeet-Lohar-29

### Repository

https://github.com/Jeet-Lohar-29/Student-Form-Portal

---

# 📜 License

This project is developed for educational and learning purposes.

Feel free to fork, modify, and enhance the project.

---

## ⭐ If you found this project useful, consider giving it a Star on GitHub!
