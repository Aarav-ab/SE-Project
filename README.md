# NagrikConnect: Smart Civic Information & Grievance Platform

[![UCS503: Software Engineering Project](https://img.shields.io/badge/Course-UCS503%20Software%20Engineering-blue)](MST-Report/main.pdf)
[![Thapar Institute of Engineering and Technology](https://img.shields.io/badge/TIET-Patiala-red)](https://www.thapar.edu/)
[![Backend: Node.js & Express](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%20%7C%20TypeScript-green)](code/backend)
[![Frontend: React & TypeScript](https://img.shields.io/badge/Frontend-React%20%7C%20TypeScript%20%7C%20Vite-61dafb)](code/frontend)

NagrikConnect is a web-based smart city civic grievance and information management platform. It allows citizens to lodge civic complaints across municipal domains (roads, streetlighting, garbage, drainage), attach media evidence, automatically categorize issues, and track transparent status lifecycles from filing to resolution.

The project provides separate citizen and department workflows for complaint filing, review, worker assignment, status updates, feedback, announcements, and SLA/department analytics.

---

## 👥 Project Team & Mentorship

- **Academic Guide**: Paramveer Sidhu
- **Course**: UCS503 Software Engineering
- **Team Members**:
  - Aarav Bansal (`1024170349`)
  - Pushkar Sheokand (`1024170381`)
  - Tarun Chaudhary (`1024170383`)

---

## 📂 Repository Structure

- **`code/backend/`**: Node.js, Express, TypeScript, and Prisma REST API server.
- **`code/frontend/`**: React 19, TypeScript, and Vite citizen & municipal department interface.
- **`Project Proposal/`**: LaTeX source code and proposal document.
- **`MST-Report/`**: Mid-semester report source and PDF.
- **`prototype/`**: Static HTML/CSS/JavaScript interface prototypes.
- **`journals/`**: Weekly engineering progress logs.

---

## 🛠️ Technology Stack

- **Frontend:** React, TypeScript, Vite, React Leaflet
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JWT and bcrypt password hashing
- **Media:** Multer-based image uploads
- **Development:** npm, tsx, ESLint

---

## ✅ Prerequisites

- Node.js 18 or later (Node.js 22 is recommended)
- npm 9 or later
- A PostgreSQL database, such as a local PostgreSQL instance or Supabase

## ⚡ Quick Start Guide

### 1. Start the Backend API Server

Create the backend environment file and configure it:

```bash
cd code/backend
cp .env.example .env
```

Set at least `DATABASE_URL`, `DIRECT_URL`, and `JWT_SECRET` in `code/backend/.env`. The database provider in `prisma/schema.prisma` is PostgreSQL. Then install and initialize the project:

```bash
# Install dependencies (first time only)
npm install
npm run prisma:generate

# Create/update database tables
npm run prisma:push

# Populate demo users and civic data
npm run prisma:seed

# Start backend server (runs at http://localhost:5000)
npm run dev
```

For a local PostgreSQL database, an example pair of URLs is:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/nagrikconnect?schema=public"
DIRECT_URL="postgresql://postgres:password@localhost:5432/nagrikconnect?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
```

### 2. Start the Frontend Application

Open a second terminal:
```bash
cd code/frontend

# Install dependencies (first time only)
npm install

# Start Vite development server (runs at http://localhost:5173)
npm run dev
```

Open **`http://localhost:5173`** in your browser.

---

## 🧪 Demo User Accounts

The database comes pre-seeded with accounts and complaints for testing:

| Role | Email / Login | Password | Capabilities |
|---|---|---|---|
| **Citizen** | `citizen123@gmail.com` | `Citizen@123` | File 3-step grievances, upload media, view grievance timeline |
| **Department Admin** | `admin123@gmail.com` | `admin@123` | Review grievances, assign field crews, track SLA performance & analytics |

---

## 🧩 Key Features

- Citizen registration and login with role-based authorization
- Three-step complaint submission with ward, category, location, description, and media evidence
- Complaint routing to relevant municipal departments
- Complaint lifecycle timeline and status tracking
- Department review, field-worker assignment, and resolution updates
- Citizen feedback and ratings
- Ward, department, category, and SLA analytics
- Public civic announcements

---

## 🧪 Available Validation Commands

Run these from their respective directories:

```bash
# Backend type-check/build
cd code/backend
npm run build

# Frontend production build
cd code/frontend
npm run build
npm run lint
```

---

## 🌐 Local URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Backend health check: `http://localhost:5000/api/health`

---

## 📚 Additional Documentation

- [Project proposal](Project%20Proposal/main.pdf)
- [MST report](MST-Report/main.pdf)
