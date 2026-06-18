require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes    = require('./routes/auth');
const patientRoutes = require('./routes/patient');
const doctorRoutes  = require('./routes/doctor');
const adminRoutes   = require('./routes/admin');

const app = express();

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth',    authRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/doctor',  doctorRoutes);
app.use('/api/admin',   adminRoutes);

// ── Health Check ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🏥 Aarogya Seva AI — Backend is running!',
    version: '1.0.0',
    endpoints: {
      auth:    ['/api/auth/register', '/api/auth/login'],
      patient: ['/api/patient/profile', '/api/patient/appointments', '/api/patient/reports', '/api/patient/prescriptions'],
      doctor:  ['/api/doctor/patients', '/api/doctor/appointments', '/api/doctor/prescription', '/api/doctor/availability'],
      admin:   ['/api/admin/stats', '/api/admin/doctors', '/api/admin/patients', '/api/admin/doctor/verify/:id', '/api/admin/doctor/:id', '/api/admin/patient/:id'],
    },
  });
});

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found.` });
});

// ── Global Error Handler ──────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ── Start Server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🏥 Aarogya Seva AI Backend`);
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}\n`);
});
