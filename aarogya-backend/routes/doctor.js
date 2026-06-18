const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getMyPatients,
  getMyAppointments,
  createPrescription,
  updateAvailability,
} = require('../controllers/doctorController');

// All routes require valid JWT + doctor role
router.use(protect, authorize('doctor'));

router.get('/patients', getMyPatients);
router.get('/appointments', getMyAppointments);
router.post('/prescription', createPrescription);
router.put('/availability', updateAvailability);

module.exports = router;
