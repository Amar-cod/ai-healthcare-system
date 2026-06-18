# AI Healthcare System / Aarogya

## Project Overview

AI Healthcare System (Aarogya) is a full-stack healthcare application combining a React Native (Expo) mobile frontend and a Node.js backend. It provides role-based access for administrators, doctors, and patients, enabling appointment management, prescriptions, reports, doctor verification, and basic AI-assisted features for better patient triage and information.

This repository contains two primary directories:
- `aarogya-backend/` — Node.js REST API server handling authentication, user management, appointments, prescriptions, and data persistence.
- `AI-HEALTHCARE/` — Expo React Native application for mobile clients (Admin, Doctor, Patient interfaces).

## Benefits

- Improved access to healthcare services via mobile interface.
- Role-based workflows to streamline administrative, clinical, and patient tasks.
- Centralized backend for secure data handling and integrations.
- Faster triage and reporting through AI-assisted features (chatbot, smart suggestions).
- Scalable architecture suitable for small clinics to larger healthcare networks.

## Key Features

- Authentication and authorization (Admin / Doctor / Patient).
- Admin dashboard: doctor verification, patient management, reports, analytics.
- Doctor features: view schedule, patient details, create prescriptions, manage availability.
- Patient features: search doctors, book appointments, view prescriptions and reports, in-app chatbot.
- Real-time or near-real-time notifications and updates (extendable via push services).
- Extensible data storage layer (configured for Supabase in `config/supabase.js`).

## System Architecture

High-level components:

- Mobile Client (`AI-HEALTHCARE/`)
  - Built with Expo + React Native.
  - Route structure separates Admin, Doctor, and Patient flows in `app/`.
  - Screens include authentication, dashboards, booking flows, chat, and profile.

- Backend API (`aarogya-backend/`)
  - Node.js application with `index.js` as the entrypoint.
  - Controllers: `authController.js`, `adminController.js`, `doctorController.js`, `patientController.js` in `controllers/`.
  - Routes: grouped by role under `routes/` (e.g., `admin.js`, `doctor.js`, `patient.js`).
  - Middleware: `middleware/auth.js` provides authentication and role checks.
  - External integraton: `config/supabase.js` contains Supabase client config (database/auth storage).

Data flow (typical request):
1. Mobile client authenticates using credentials, receives a JWT/session token.
2. Client calls protected API endpoints with token in headers.
3. Backend middleware validates token and role, then forwards request to appropriate controller.
4. Controller accesses database (via Supabase or configured DB client) to read/write data.
5. Response is returned to the client and UI updates.

Optional extension points:
- Push notifications (Expo push tokens or FCM).
- Web dashboard for admins built from the same API.
- AI microservice for advanced triage, symptom analysis, or NLP-based report parsing.

## Deployment & Local Setup

Prerequisites:
- Node.js (16+ recommended)
- npm or yarn
- Expo CLI (for the mobile app)
- Supabase account or a compatible Postgres database (if using Supabase features)

Backend (quick start):

1. Open `aarogya-backend/` and install dependencies:

```powershell
cd aarogya-backend
npm install
```

2. Configure environment variables as required by `config/supabase.js` (e.g., `SUPABASE_URL`, `SUPABASE_KEY`) or update the config to match your database client.

3. Start the backend server:

```powershell
npm start
# or
node index.js
```

Frontend (mobile app):

1. Open `AI-HEALTHCARE/` and install dependencies:

```powershell
cd AI-HEALTHCARE
npm install
```

2. Start Expo:

```powershell
npx expo start
```

3. Use the Expo app or simulator to run the mobile application. Update API base URLs in the app configuration (e.g., environment file or a constants file) to point to your running backend.

## Configuration

- Backend Supabase: see `aarogya-backend/config/supabase.js` and set the appropriate environment variables.
- Mobile API base URL: search the `AI-HEALTHCARE/app` folder for API endpoint constants and update accordingly.

## Architecture Diagram (Conceptual)

Frontend (Expo app)
  ↕ HTTPS
Backend (Node.js + Express)
  ↕ Supabase/Postgres
External Services: Push Notifications, File Storage, AI Microservice

(You can generate a visual diagram using any diagram tool. Recommended nodes: Mobile Client, Auth Middleware, REST API, Database, External Services.)

## Project Structure Summary

- `aarogya-backend/`
  - `index.js` — server entrypoint
  - `package.json` — backend dependencies and scripts
  - `config/` — configuration for Supabase and other services
  - `controllers/` & `routes/` — API logic and routing
  - `middleware/` — auth and other express middleware

- `AI-HEALTHCARE/`
  - `app/` — Expo app screens and navigation
  - `assets/` — static images and icons
  - `package.json` — mobile app dependencies

## Testing

- Backend: add unit and integration tests (Jest or Mocha recommended) to `aarogya-backend/`.
- Frontend: use Expo testing utilities and component/unit tests with `@testing-library/react-native`.

## Contributing

- Fork the repository and open a pull request with a clear description.
- Document changes to APIs in the README or add an OpenAPI/Swagger spec.
- Add tests for new features and ensure existing tests pass.

## Security & Privacy

- Store secrets and API keys in environment variables, never commit them.
- Follow local regulations for storing medical information (e.g., HIPAA, GDPR) when handling PII or PHI.

## License

Specify your license here (e.g., MIT). If you have a license file, add or update it at the repository root.

## Contact / Maintainers

For questions or contributions, reach out to the project maintainer listed in `package.json` or open an issue in this repository.

---

This README provides an overview and actionable setup steps. If you want, I can also:
- add a visual architecture diagram file,
- update the `AI-HEALTHCARE/app` to include runtime-config for API base URL,
- or generate a minimal `docker-compose` to run the backend + Postgres locally.
