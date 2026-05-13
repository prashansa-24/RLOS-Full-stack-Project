# Customer Portal Banking — Frontend

A React-based customer-facing portal for submitting and tracking loan applications.

## Tech Stack

| Tool | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| Tailwind CSS | 4 |
| Radix UI | Latest |
| Framer Motion | 12 |

## Project Structure

```
src/
├── assets/              # Static assets
├── components/          # Reusable UI components
│   ├── Field.jsx        # Labelled form field wrapper
│   ├── Navbar.jsx       # Top navigation bar
│   ├── Footer.jsx       # Page footer
│   └── ui/              # shadcn-style primitives (button, card, input, label, select)
├── pages/
│   ├── Home.jsx         # Landing page
│   ├── LoanApplication.jsx  # Multi-step loan application form
│   ├── Track.jsx        # Application status tracker
│   └── Contact.jsx      # Contact us page
├── services/
│   └── api.js           # Fetch wrappers for backend REST API
├── utils/
│   └── helpers.js       # Shared utilities (e.g. reference number generator)
├── lib/
│   └── utils.js         # Class name merge utility (clsx + tailwind-merge)
└── App.jsx              # Root component — state-based page routing
```

## Pages

- **Home** — Introduction and call-to-action to apply for a loan.
- **Loan Application** — Three-step wizard:
  1. Personal & KYC Details (name, PAN, Aadhaar, address)
  2. Employment & Financial Details (type, salary, existing EMI)
  3. Loan Details (type, amount, tenure, purpose)
- **Track** — Look up application status by reference number.
- **Contact** — Contact information and enquiry form.

## API Integration

All API calls target `http://localhost:8080/api/dashboard` (the Spring Boot backend).

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/dashboard/KycDetails` | Save personal & KYC details |
| POST | `/api/dashboard/employment` | Save employment & financial details |
| POST | `/api/dashboard/LoanDetails` | Save loan requirements |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Build for Production

```bash
npm run build
```

The output is placed in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Notes

- Navigation is handled via React state (`currentPage`) rather than a URL router.
- Ensure the backend is running at port `8080` before using the Loan Application form.
