# Alden Manor

### A Premium Boutique Hotel Website | Islamabad, Pakistan

Alden Manor is a full-stack boutique hotel website featuring an interactive 3D property tour, room listings, an online booking system, and an administrative dashboard.

The project started from an open-source 3D bed-and-breakfast website template and was customized and extended with a Node.js, Express, and MongoDB backend to support hotel room and reservation management.

**Currency:** PKR (Pakistani Rupees)

---

## Features

### Guest Website
- Premium hotel website design with responsive layouts.
- Interactive 3D hotel tour built with Three.js and React Three Fiber.
- Scroll-based room exploration and interactive floor plan.
- Room information, amenities, photographs, and pricing.
- Booking form with guest details, room selection, and stay dates.
- Automatic booking reference generation.
- Booking validation, including guest capacity and date checks.
- Room availability checking.
- Direct email and telephone links.

### Booking Management
- Store guest reservations in MongoDB.
- Generate unique booking reference numbers.
- Calculate booking totals using room prices stored in the database.
- Prevent overlapping reservations for the same room.
- Track booking statuses:
  - Pending
  - Confirmed
  - Cancelled
- View and delete reservations through the admin dashboard.

### Admin Dashboard
- Admin login using email and password.
- JWT-based authentication.
- Password hashing with bcrypt.
- Protected administrative API routes.
- View and manage room listings.
- Add and delete rooms.
- View guest bookings.
- Update booking statuses.
- Delete bookings.

---

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | Astro, React, JavaScript, TypeScript |
| Styling | CSS |
| 3D Experience | Three.js, React Three Fiber, Drei |
| Animations | GSAP, Lenis |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Development Tools | VS Code, Git, GitHub, MongoDB Compass |

---

## Project Structure

```text
alden-manor/
│
├── public/
│   ├── media/
│   ├── models/
│   └── draco/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── tour/
│   │
│   ├── data/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── login.astro
│   │   │   └── dashboard.astro
│   │   ├── booking.astro
│   │   └── index.astro
│   │
│   └── styles/
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── app.js
│   ├── server.js
│   └── .env.example
│
├── model/
├── .github/
├── astro.config.mjs
├── package.json
├── LICENSE
└── README.md
```

---

## Database Structure

The application uses MongoDB with Mongoose models.

| Collection / Model | Purpose |
|---|---|
| Rooms | Stores room details, descriptions, prices, capacity, amenities, and images. |
| Bookings | Stores guest information, reservation dates, booking references, prices, and statuses. |
| Users | Stores administrative accounts, email addresses, hashed passwords, and roles. |
| ContactMessages | Stores contact messages and their statuses. |

### Room Management

Room prices are stored in the database rather than relying exclusively on frontend values. This allows administrators to manage room information and pricing through the backend.

The initial room seed script provides five sample room categories.

### Booking Management

Each booking stores:
- Guest name, email, and phone number.
- Selected room.
- Number of guests.
- Check-in and check-out dates.
- Number of nights.
- Price per night.
- Total booking price.
- Unique booking reference.
- Booking status.

---

## Getting Started

### Requirements

Install the following before running the project:

- Node.js and npm.
- MongoDB Community Server or another accessible MongoDB instance.
- Git.

MongoDB Compass is optional but useful for viewing database collections.

### 1. Clone the Repository

```bash
git clone https://github.com/momina-codebase/alden-manor.git
```

Move into the project directory:

```bash
cd alden-manor
```

Switch to the development branch:

```bash
git checkout alden-manor-development
```

### 2. Install Frontend Dependencies

From the project root:

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Use the following configuration as a starting point:

```env
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/alden_manor

FRONTEND_URL=http://localhost:4324

JWT_SECRET=your_secure_random_secret

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_admin_password
```

Replace the example admin credentials and JWT secret with your own secure values.

The `ADMIN_EMAIL` and `ADMIN_PASSWORD` variables are used when creating the initial admin account.

For the frontend, create a separate `.env` file in the project root:

```env
PUBLIC_API_URL=http://localhost:5000
```

**Important:** Never upload real `.env` files, passwords, JWT secrets, or database credentials to GitHub.

### 5. Start MongoDB

Make sure your MongoDB service is running before starting the backend.

The default local database connection is:

```text
mongodb://127.0.0.1:27017/alden_manor
```

### 6. Seed the Initial Rooms

From the `server` directory, run:

```bash
node scripts/seedRooms.js
```

This inserts the five initial sample rooms into the database.

**Warning:** The seed script clears the existing Rooms collection before inserting the sample data. Do not run it on a database containing room data you want to preserve.

### 7. Create an Admin Account

From the `server` directory, run:

```bash
node scripts/createAdmin.js
```

The script reads the admin email and password from the server environment variables and creates the initial admin account.

It will not create another account if one with the same email already exists.

### 8. Run the Backend

Open a terminal inside the `server` directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

API health check:

```text
http://localhost:5000/api/health
```

### 9. Run the Frontend

Open a second terminal in the project root:

```bash
npm run dev
```

Open the website:

```text
http://localhost:4324
```

The frontend and backend must both be running for database-backed booking and administration features to work.

---

## Application Routes

| Page | URL | Purpose |
|---|---|---|
| Home | `/` | Main hotel website and 3D tour |
| Booking | `/booking` | Guest reservation form |
| Admin Login | `/admin/login` | Administrative login |
| Admin Dashboard | `/admin/dashboard` | Room and booking management |

---

## Backend API Reference

All API endpoints use the `/api` prefix.

### Health

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public |

### Rooms

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/rooms` | Public |
| GET | `/api/rooms/:id` | Public |
| POST | `/api/rooms` | Admin |
| PUT | `/api/rooms/:id` | Admin |
| DELETE | `/api/rooms/:id` | Admin |

### Bookings

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/bookings/availability` | Public |
| POST | `/api/bookings` | Public |
| GET | `/api/bookings` | Admin |
| GET | `/api/bookings/:id` | Admin |
| PUT | `/api/bookings/:id` | Admin |
| DELETE | `/api/bookings/:id` | Admin |

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |

Successful login returns a JWT token. Protected administrative endpoints require it in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Contact Messages

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/contact` | Public |
| GET | `/api/contact` | Currently public |
| PUT | `/api/contact/:id/read` | Currently public |

Contact message endpoints are implemented in the backend but are not currently part of the admin dashboard. Authentication and authorization should be added to the message-management endpoints before production deployment.

---

## Development Commands

### Frontend

Run these commands from the project root.

| Command | Description |
|---|---|
| `npm run dev` | Starts the Astro development server. |
| `npm run build` | Builds the frontend for production. |
| `npm run preview` | Previews the production build locally. |
| `npm run check` | Runs Astro and TypeScript checks. |

### Backend

Run these commands from the `server` directory.

| Command | Description |
|---|---|
| `npm run dev` | Starts the backend with Nodemon. |
| `npm start` | Starts the backend with Node.js. |

---

## Deployment Notes

The frontend and backend are separate applications and need appropriate hosting and configuration.

Before deployment:

- Configure a production MongoDB database.
- Set production environment variables.
- Use a strong, private JWT secret.
- Configure CORS for the actual frontend domain.
- Set the frontend `PUBLIC_API_URL` to the deployed backend URL.
- Secure the contact message endpoints.
- Replace example email, telephone, address, and map details with verified hotel information.
- Configure production hosting for both applications.

The repository also includes a GitHub Pages workflow inherited from the original template. It is designed for the original static frontend and does not deploy the Express backend or MongoDB database. A separate backend deployment is required for the full-stack application.

---

## Future Improvements

Potential improvements include:

- Online payment gateway integration.
- Automated booking confirmation emails.
- Improved booking concurrency protection.
- Contact message management in the admin dashboard.
- Image upload and management for hotel rooms.
- Production deployment and domain configuration.

---

## Original Project and Attribution

Alden Manor was developed using the open-source 3D bed-and-breakfast website template by **Matteo Vanzini**.

Original repository:

https://github.com/mattoznav/templates-bnb-website

The original project provided the foundation for the interactive 3D house tour, room presentation, and frontend experience. Alden Manor includes additional branding, backend development, database integration, booking functionality, authentication, and administrative features.

The original MIT License is retained in this repository. Please refer to the `LICENSE` file for the complete license terms and copyright notice.

---

## Author

**Momina**

Software Engineering Student

GitHub: https://github.com/momina-codebase

**Project:** Alden Manor  
**Location:** Islamabad, Pakistan  
**Focus:** Full-Stack Web Development
