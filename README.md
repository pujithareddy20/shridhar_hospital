# Sridhar Multi Speciality Hospital — Website & Admin Suite

> **Hospital Concept & Proposal Website**  
> Prepared for **Sridhar Multi Speciality Hospital**, Santosh Nagar, Hyderabad.

---

## 1. Project Overview

This repository contains the full-stack web application, responsive patient portal, appointment management workflow, and administration dashboard for **Sridhar Multi Speciality Hospital**.

The system is architected with a **Dual Data Layer**:
1. **Live Firebase / Cloud Firestore Mode**: Directly binds to Firebase Authentication and Cloud Firestore when `.env` credentials are provided.
2. **Reactive Mock & LocalStorage Engine**: Works immediately out-of-the-box for client presentations and proposal demonstrations without any required cloud configuration.

---

## 2. Verified Hospital Information

In strict adherence to project requirements, only confirmed public listing facts are represented as factual data. All unverified fields are marked with `"Information to be confirmed by the hospital."`

- **Hospital Name**: Sridhar Multi Speciality Hospital
- **Type**: General Hospital / Multi-Speciality Hospital
- **Address**: No. 7-99, Maruthi Nagar Main Rd, opposite Bata Show Room, Maruthi Nagar, New Santoshnagar, Santosh Nagar, Hyderabad, Telangana 500059
- **Phone**: `099894 44608`
- **Availability**: Open 24 hours / 24×7 *(Listed listing — subject to hospital confirmation)*
- **Google Reviews**: 3.9 / 5 from 49 Google reviews
- **Identified Specialties**: Orthopedics, Gynecology
- **Identified Doctors**: Dr. Sreekanth, Dr. T. Narendra, Dr. Pallavi P.

---

## 3. Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Vite, React Router DOM v7, Framer Motion
- **Icons**: Lucide React & React Icons
- **Forms**: React Hook Form with validation schemas
- **Backend & Database**: Firebase Auth, Cloud Firestore, Firebase Storage
- **Image Optimization**: ImageKit CDN integration layer with WebP fallbacks
- **SEO & Accessibility**: Schema.org JSON-LD structured data (`Hospital` / `MedicalBusiness`), sitemap.xml, robots.txt, dynamic OpenGraph headers, WCAG AA compliance.

---

## 4. Routes

### Public Website
- `/` — Homepage (Hero, 4 CTAs, Quick Info, About, Specialties, Doctors, Reviews, FAQs)
- `/about` — Hospital Introduction, Mission, Vision, and Verification Status
- `/specialities` — Clinical Departments (Orthopedics, Gynecology, General Medicine)
- `/doctors` — Practicing Physicians with modal appointment booking
- `/appointment` — Interactive appointment booking request form with reference code generation
- `/gallery` — Filterable photo gallery with full-screen Lightbox viewer
- `/reviews` — Verified Google Reviews summary & rating distribution
- `/faq` — Searchable patient questions and answers accordion
- `/location` — Google Maps navigation, landmark directions, and parking notes
- `/contact` — Hospital contact details and enquiry submission form

### Admin Management Portal (`/admin`)
- `/admin/login` — Secure administrator login
- `/admin` — KPI Metrics dashboard and recent appointment request stream
- `/admin/appointments` — Appointment management (search, filter, status toggles, deletion, detail view)
- `/admin/enquiries` — Patient enquiry inbox and status handler
- `/admin/doctors` — Doctor profile CRUD
- `/admin/services` — Hospital department & service CRUD
- `/admin/gallery` — Photo gallery & ImageKit CDN management
- `/admin/testimonials` — Patient review management (clearly tagged demo/live)
- `/admin/faq` — FAQ management
- `/admin/settings` — Hospital contact details, timings, demo notice banner toggle, and SEO metadata

---

## 5. Demo Admin Credentials

For presentation and evaluation purposes, use:

- **Admin Email**: `admin@sridharhospital.com`
- **Password**: `admin123`
- *(Or click the "Auto-fill" button on the `/admin/login` screen)*

---

## 6. Getting Started Locally

### Prerequisites
- Node.js (v18 or newer)
- npm or yarn

### Installation
```bash
# Clone or navigate to the project directory
cd sridhar-hospital

# Install dependencies
npm install

# Run the local development server
npm run dev
```

The application will be live at `http://localhost:5173`.

---

## 7. Production Build & Verification

```bash
# Compile and build production bundle
npm run build

# Preview the production build locally
npm run preview
```

---

## 8. Deployment on Vercel

1. Push this repository to GitHub / GitLab / Bitbucket.
2. In the Vercel Dashboard, click **Add New Project** and select the repository.
3. Set Framework Preset to **Vite**.
4. Configure Environment Variables from `.env.example` if connecting to live Firebase.
5. Click **Deploy**.

---

## 9. Security & Data Integrity

- **Strict Firestore Rules**: Protected in `firestore.rules`. Public visitors can only create appointments/enquiries. All reading, updating, and deletions require admin authentication.
- **No Medical Misinformation**: Zero invented degrees, fake patient quotes, or unverified treatment claims.
- **Demo Watermark**: A subtle disclaimer in the footer identifies this concept proposal. It can be toggled off directly from the Admin Settings once the hospital officially approves the design.
