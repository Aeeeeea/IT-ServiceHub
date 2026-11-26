# IT ServiceHub

### Help Desk & SLA Analytics System

IT ServiceHub is a web-based IT Help Desk and SLA Analytics System designed to streamline IT support operations, manage service requests, and monitor Service Level Agreement (SLA) performance.

The system provides a centralized platform for employees to submit IT support tickets and for IT staff and administrators to manage, track, and resolve requests.

## Features

- **Ticket Management** – Create, view, assign, track, and manage IT support tickets.
- **Role-Based Access Control** – Separate access and permissions for Employees, IT Staff, and Administrators.
- **SLA Management** – Monitor ticket deadlines and track SLA performance.
- **Dashboard & Analytics** – View ticket statistics, SLA compliance, and performance metrics.
- **Ticket Comments** – Communicate and share updates within support tickets.
- **Notifications** – Receive updates about ticket activities.
- **Knowledge Base** – Access IT support information and helpful resources.
- **Reports & Export** – Generate reports and export ticket and SLA data.

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Recharts
- Lucide React
- Axios

### Backend

- Node.js
- Express.js
- SQLite
- PostgreSQL
- better-sqlite3
- JWT Authentication
- Multer

## Project Structure

```text
IT-Helpdesk-SLA/
├── backend/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── uploads/
│   ├── database.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Aeeeeea/IT-ServiceHub.git
cd IT-ServiceHub
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Example:

```env
PORT=5001
JWT_SECRET=your_secure_secret_key
```

Use your own secure secret. Do not upload `.env` to GitHub.

### 4. Install Frontend Dependencies

Open another terminal from the project root:

```bash
cd IT-ServiceHub/frontend
npm install
```

## Running the Application

### Start the Backend

From the backend directory:

```bash
npm run dev
```

The backend API runs at:

```text
http://localhost:5001
```

### Start the Frontend

From the frontend directory:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser (usually `http://localhost:5173`).

## Database Architecture

IT ServiceHub currently uses **Neon PostgreSQL** as its primary database.

- **Neon PostgreSQL:** The active database used by the backend application through the `pg` package and `DATABASE_URL` environment variable.
- **SQLite:** Retained legacy database implementation and local database files, using `better-sqlite3`.

The current application starts after verifying its connection to Neon PostgreSQL. SQLite is preserved in the repository but is not currently configured as a selectable alternative database.

## Build Frontend

To create a production build:

```bash
cd frontend
npm run build
```

The production files are generated in the `frontend/dist` directory.

## Project Status

IT ServiceHub is an ongoing development project. Features and improvements may be added as development continues.

## Author

**Aung Suu May**

GitHub: [@Aeeeeea](https://github.com/Aeeeeea)

---

*IT ServiceHub – Help Desk & SLA Analytics System*