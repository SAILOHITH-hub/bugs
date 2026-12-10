# Bug Tracker – Incident Management System

**MERN Stack | Software Developer Internship Assessment | Frigga Cloud Labs**

## 1. Project Overview

Bug Tracker is a full-stack incident management application developed using the MERN stack (MongoDB, Express.js, React.js and Node.js).

The application helps software teams report, assign, track and resolve software bugs and incidents through a simple workflow.

It provides two user roles: Reporter and Assignee. Reporters can create incidents, while Assignees can manage assigned incidents, update their status and add comments.

## 2. Live Application

| Component | Link |
|---|---|
| Frontend | https://bugs-vercel.vercel.app |
| Backend API | https://bugs-api-3nhy.onrender.com |
| GitHub Repository | https://github.com/SAILOHITH-hub/bugs |
| API Health Check | https://bugs-api-3nhy.onrender.com/api/health |

## 3. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication

### Database
- MongoDB
- Mongoose

### Development and Deployment Tools
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension
- GitHub Copilot CLI
- Render
- Vercel

## 4. Features and Functionality

### User Authentication
- User registration
- User login
- JWT-based authentication
- Reporter and Assignee roles

### Incident Management
- Create new incidents
- Assign incidents to Assignees
- View incident details
- Manage incident workflows

### Incident Status

The application supports three incident statuses:

1. Open
2. In Progress
3. Resolved

### Comments
- Add comments to incidents.
- View incident discussions.

### Role-Based Workflow
- Reporters create incidents.
- Assignees manage assigned incidents.
- Assignees update incident status.
- Users can communicate through comments.

## 5. Application Screenshots

The following screenshots show the main application workflows.

### 5.1 Login Page

The login page allows registered users to access the Bug Tracker application.

<img width="1920" height="1200" alt="Bug Tracker Login Page" src="https://github.com/user-attachments/assets/ecca819b-8fa4-4e40-a261-cf309669e091" />

### 5.2 Incident Dashboard

The dashboard displays incident statistics, recent incidents, severity, status and assignee information.

<img width="1920" height="1200" alt="Bug Tracker Incident Dashboard" src="https://github.com/user-attachments/assets/1d725aa3-5a3d-418e-a69b-0d5ff27fd573" />

### 5.3 Create Incident

The incident creation form allows users to enter an incident title, description, severity and assignee.

<img width="1920" height="1200" alt="Create Incident Form" src="https://github.com/user-attachments/assets/d1b5d4fd-462e-4c0b-82b2-6a5e406fb786" />

### 5.4 Incident Details and Discussion

The incident details page displays the incident description, severity, current status, assignee and discussion comments.

<img width="1920" height="1200" alt="Incident Details and Comments" src="https://github.com/user-attachments/assets/27d4f87b-c7c1-4235-b206-b03737eda6e8" />

## 6. Application Architecture

The application follows a client-server architecture.

```text
Bug Tracker
│
├── Frontend (React + Vite)
│   ├── Registration
│   ├── Login
│   ├── Dashboard
│   ├── Incident Management
│   └── Comments
│
├── Backend (Node.js + Express)
│   ├── Authentication
│   ├── User Management
│   ├── Incident APIs
│   ├── Comment APIs
│   └── Error Handling
│
└── Database (MongoDB)
    ├── Users
    ├── Incidents
    └── Comments
```

## 7. Project Folder Structure

```text
bugs/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   └── api.js
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 8. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/SAILOHITH-hub/bugs.git
cd bugs
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
ASSIGNEE_INVITE_CODE=your_private_invite_code
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### Step 3: Install Frontend Dependencies

Open another terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application:

http://localhost:5173

**Security:** Never upload `.env` files, database credentials, JWT secrets or private invitation codes to GitHub.

## 9. Testing and Debugging

The following application workflows were tested:

| Test Case | Result |
|---|---|
| Reporter registration | Passed |
| User login | Passed |
| Incident creation | Passed |
| Incident assignment | Passed |
| Assignee login | Passed |
| Status update | Passed |
| Incident comments | Passed |
| Backend health check | Passed |
| Online frontend connectivity | Passed |

## 10. Deployment

The application is deployed using cloud hosting services.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

The React frontend communicates with the Express backend through the deployed API.

## 11. AI Development Experience – Code0

I used the Code0 VS Code extension as an AI development assistant during the review of my MERN Bug Tracker project. It helped me understand the existing codebase, analyze the application architecture and identify possible improvements.

The following three activities were performed in review-only mode. No application files were intentionally modified during these reviews.

### Activity 1: Security and Code Quality Review

**Objective:** Review the project for potential security risks and code quality improvements.

**How Code0 Helped:**
- Reviewed the existing MERN application.
- Identified 14 potential security and code quality improvement areas.
- Highlighted concerns involving JWT security, invite-code security, validation, error handling and authorization.
- Suggested possible improvements without applying code changes.

**Independent Verification:**
- Used Git commands such as `git status` and `git diff` to check tracked application file changes.
- Reviewed the Git results to understand whether application code had been modified.

**Outcome:** Improved my understanding of common web application security risks and the importance of reviewing suggested changes before applying them.

**Changes Made:** No application code changes were applied.

### Activity 2: Backend API Understanding

**Objective:** Understand the backend API structure, authentication, routes, controllers and database models.

**How Code0 Helped:**
- Explained authentication routes for registration, login and retrieving the logged-in user.
- Described user routes for listing assignees.
- Explained incident routes for creating, viewing, updating and deleting incidents.
- Described comment routes for listing and adding comments.
- Explained JWT Bearer authentication and authentication middleware.
- Explained validation rules, authorization permissions and common API error responses.
- Described how routes, controllers and MongoDB models work together.

**Independent Verification:** Code0 provided an explanation of the backend implementation. The relevant route, middleware, controller and model files still need to be checked independently against that explanation.

**Outcome:** Improved my understanding of REST API methods, JWT authentication, role-based permissions, request validation, error handling and MongoDB integration.

**Changes Made:** No application files were modified during this review.

### Activity 3: React Frontend Component Review

**Objective:** Understand the React frontend architecture and how it communicates with the backend API.

**How Code0 Helped:**
- Explained the login and registration workflows.
- Described the incident dashboard, filters and incident creation process.
- Explained incident details, comments and status updates.
- Described how `App.jsx` manages application state and how `api.js` handles API requests.
- Explained how the frontend sends JWT authentication tokens to the backend.
- Identified opportunities for reusable components.
- Suggested UI improvements, including loading states, error messages, search improvements and component separation.

**Independent Verification:** Code0 provided an explanation of the frontend implementation. The files `client/src/App.jsx` and `client/src/api.js` still need to be checked independently against that explanation.

**Outcome:** Improved my understanding of React state management, API integration, authentication flow, frontend-backend communication and component organization.

**Changes Made:** No application files were modified during this review.

### Overall Learning from Code0

Through these three activities, I gained experience in:

- Using an AI development assistant to understand an existing codebase.
- Reviewing backend APIs and frontend components.
- Identifying potential security and code quality issues.
- Understanding JWT authentication and role-based access.
- Using Git to review and track code changes.
- Evaluating AI suggestions instead of accepting them without verification.

**Conclusion:** Code0 helped me understand my MERN Bug Tracker project more deeply and identify areas for future improvement. I used it as a supporting development tool while retaining responsibility for understanding and verifying the project.

## 12. Known Limitations

The Code0 review identified potential security and maintainability improvements, including:

- Authentication rate limiting.
- Stronger input validation.
- Improved error handling.
- Dependency security updates.
- Pagination for larger incident lists.
- Additional automated tests.

These recommendations have not yet been implemented or verified as fixed.

## 13. Future Enhancements

- Add automated unit and integration tests.
- Improve incident search and filtering.
- Add pagination.
- Improve security and validation.
- Add incident notification functionality.
- Improve dashboard reporting.

## 14. Conclusion

The Bug Tracker project demonstrates the development and deployment of a full-stack MERN application.

Through this project, I gained practical experience in React frontend development, Express API development, MongoDB integration, authentication, role-based workflows, debugging, GitHub and cloud deployment.

The project also provided experience with AI-assisted code review using Code0.

---

**Developed as part of the Software Developer Intern practical assessment at Frigga Cloud Labs.**
