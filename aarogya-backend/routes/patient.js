const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
  getAppointments,
  bookAppointment,
  getReports,
  getPrescriptions,
} = require('../controllers/patientController');

// All routes require valid JWT + patient role
router.use(protect, authorize('patient'));

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/appointments', getAppointments);
router.post('/appointments', bookAppointment);
router.get('/reports', getReports);
router.get('/prescriptions', getPrescriptions);

module.exports = router;
