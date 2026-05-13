# Customer Portal Banking — Full Stack Application

A full-stack loan management portal that allows customers to submit multi-step loan applications, track their application status, and contact support. The system is built with a React frontend and a Spring Boot REST API backend backed by Microsoft SQL Server.

---

## Repository Structure

```
RLOS Full Stack Project/
├── Customer-Portal-Banking/          # React frontend (Vite)
└── Customer-Portal-Banking-Backend/  # Spring Boot backend (Maven WAR)
```

---

## Architecture Overview

```
┌─────────────────────────────┐         HTTP/JSON         ┌──────────────────────────────────┐
│     React Frontend          │  ──────────────────────►  │     Spring Boot Backend          │
│  localhost:5173             │                           │     localhost:8080               │
│                             │  ◄──────────────────────  │                                  │
│  Pages:                     │                           │  REST API: /api/dashboard        │
│  • Home                     │                           │                                  │
│  • Loan Application (3-step)│                           │  Controllers:                    │
│  • Track Application        │                           │  • KycController                 │
│  • Contact Us               │                           │  • EmploymentController          │
└─────────────────────────────┘                           │  • LoanController                │
                                                          └──────────────┬───────────────────┘
                                                                         │ JPA / Hibernate
                                                                         ▼
                                                          ┌──────────────────────────────────┐
                                                          │   Microsoft SQL Server           │
                                                          │   Database: LMS_DEMO             │
                                                          └──────────────────────────────────┘
```

---

## Tech Stack

### Frontend
| Technology | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| Tailwind CSS | 4 |
| Radix UI | Latest |
| Framer Motion | 12 |

### Backend
| Technology | Version |
|---|---|
| Java | 8 |
| Spring Boot | 2.7.4 |
| Spring Data JPA | — |
| Microsoft SQL Server | — |
| Maven | 3.6+ |
| Packaging | WAR |

---

## Features

- **Multi-step Loan Application** — Three-step wizard collecting KYC, employment, and loan details.
- **Application Tracking** — Customers can track their application status by reference number.
- **Contact Page** — Reach out for enquiries or support.
- **Persistent Storage** — All form data is saved to Microsoft SQL Server via JPA.
- **CORS Configured** — Backend accepts cross-origin requests from the frontend during development.

---

## REST API

All endpoints are served from `http://localhost:8080/api/dashboard`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/dashboard/KycDetails` | Save personal & KYC information |
| POST | `/api/dashboard/employment` | Save employment & financial information |
| POST | `/api/dashboard/LoanDetails` | Save loan requirements |

All responses follow a unified wrapper:

```json
{
  "status": 200,
  "message": "Successfully Added the data to DB",
  "data": { ... }
}
```

---

## Getting Started

### Prerequisites

| Requirement | Version |
|---|---|
| Node.js | 18+ |
| npm | 9+ |
| Java JDK | 8+ |
| Maven | 3.6+ |
| Microsoft SQL Server |

---

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "RLOS Full Stack Project"
```

---

### 2. Backend Setup

```bash
cd Customer-Portal-Banking-Backend
```

Configure the database in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:sqlserver://<HOST>:1433;databaseName=LMS_DEMO;encrypt=true;trustServerCertificate=true
spring.datasource.username=<USERNAME>
spring.datasource.password=<PASSWORD>
```

> **Security notice:** Do not commit real credentials to version control. Use environment variables or a secrets manager in production.

Run the backend:

```bash
./mvnw spring-boot:run
```

The API is available at `http://localhost:8080`.

---

### 3. Frontend Setup

Open a new terminal:

```bash
cd Customer-Portal-Banking
npm install
npm run dev
```

The app is available at `http://localhost:5173`.

---

### Build for Production

**Backend WAR:**
```bash
cd Customer-Portal-Banking-Backend
./mvnw clean package
# Output: target/Backend-0.0.1-SNAPSHOT.war
```

**Frontend static assets:**
```bash
cd Customer-Portal-Banking
npm run build
# Output: dist/
```

---

## Project Structure

### Frontend (`Customer-Portal-Banking/`)

```
src/
├── components/
│   ├── Field.jsx          # Labelled form field wrapper
│   ├── Navbar.jsx         # Top navigation bar
│   ├── Footer.jsx         # Page footer
│   └── ui/                # Reusable primitives (button, card, input, label, select)
├── pages/
│   ├── Home.jsx
│   ├── LoanApplication.jsx
│   ├── Track.jsx
│   └── Contact.jsx
├── services/
│   └── api.js             # Fetch wrappers for backend REST API
├── utils/
│   └── helpers.js         # Reference number generator and shared utilities
├── lib/
│   └── utils.js           # clsx + tailwind-merge helper
└── App.jsx                # Root component with state-based routing
```

### Backend (`Customer-Portal-Banking-Backend/`)

```
src/main/java/com/CustomerPortalBanking/Backend/
├── config/
│   └── CorsConfig.java
├── controller/
│   ├── KycController.java
│   ├── EmploymentController.java
│   └── LoanController.java
├── entity/
│   ├── KycDetails.java
│   ├── EmploymentDetails.java
│   ├── LoanRequirements.java
│   └── ResponseData.java
├── repository/            # Spring Data JPA repositories
├── service/               # Business logic layer
└── exception/
    ├── CustomException.java
    └── ErrorResponse.java
```

---

## Development Notes

- The frontend uses React state for navigation — there is no URL-based router.
- Hibernate `ddl-auto=update` automatically creates and updates tables on startup.
- CORS is open to all origins in development. Restrict `allowedOrigins` to the production frontend URL before deploying.
- Run tests with `./mvnw test` (backend) and `npm run lint` (frontend).
