const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getAllDoctors,
  getAllPatients,
  verifyDoctor,
  deleteDoctor,
  deletePatient,
  getStats,
} = require('../controllers/adminController');

// All routes require valid JWT + admin role
router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/doctors', getAllDoctors);
router.get('/patients', getAllPatients);
router.put('/doctor/verify/:id', verifyDoctor);
router.delete('/doctor/:id', deleteDoctor);
router.delete('/patient/:id', deletePatient);

module.exports = router;
