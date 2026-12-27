# IT ServiceHub

A help desk app where employees report IT problems and IT staff work on them. I later added login monitoring to it, because I'm learning cybersecurity and want to become a security analyst.

## What it does

Employees create tickets and can only see their own. IT staff and admins see all tickets, assign them and update them. There are also comments, notifications, SLA deadlines, a knowledge base and reports.

## Security part

The app records each successful and failed login with the IP address. The SOC Alerts page (admin and IT staff only) shows:

- a successful login after 3 or more failures within 5 minutes
- one IP failing on 3 or more accounts within a 10 minute window

These rules relate to MITRE ATT&CK T1110 (Brute Force), including T1110.003 (Password Spraying).

The first kind of alert can be marked Open, Investigating or Closed.

## Built with

## Tools

- Frontend: React, Vite, JavaScript, Tailwind CSS, React Router, Recharts, Lucide React
- Backend: Node.js, Express, Multer
- Database: PostgreSQL (Neon)
- Security: JWT, bcrypt password hashing, role-based access
- Testing and development: curl, VS Code, Git, GitHub

## Running it

Create `backend/.env`:

```
PORT=5001
JWT_SECRET=your_secret
DATABASE_URL=your_neon_url
```

Backend:

```
cd backend
npm install
node create-security-table.js
node add-status-column.js
npm run dev
```

Frontend, in a second terminal:

```
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173.

Note: the two scripts above only set up the security log. The other tables need to exist in your database already.

## Still to improve

- No limit on login attempts yet
- Spraying that crosses two time windows can be missed
- The API address is hardcoded to localhost
- Old SQLite files are still in the code