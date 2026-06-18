const supabase = require('../config/supabase');

// ── GET /api/doctor/patients ─────────────────────────────────────────────────
// Returns all unique patients who have had an appointment with this doctor
const getMyPatients = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: doctor } = await supabase
      .from('doctors')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor profile not found.' });

    const { data: appointments, error } = await supabase
      .from('appointments')
      .select(`
        patient_id,
        patients (
          id, age, gender, blood_group, health_status,
          users ( id, name, email, phone )
        )
      `)
      .eq('doctor_id', doctor.id);

    if (error) throw error;

    // De-duplicate patients
    const seen = new Set();
    const patients = [];
    for (const appt of appointments) {
      if (appt.patients && !seen.has(appt.patient_id)) {
        seen.add(appt.patient_id);
        patients.push(appt.patients);
      }
    }

    return res.json({ success: true, count: patients.length, data: patients });
  } catch (err) {
    console.error('getMyPatients error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── GET /api/doctor/appointments ─────────────────────────────────────────────
const getMyAppointments = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: doctor } = await supabase
      .from('doctors')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor profile not found.' });

    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        patients (
          id, age, gender, blood_group,
          users ( name, email, phone )
        )
      `)
      .eq('doctor_id', doctor.id)
      .order('date', { ascending: true });

    if (error) throw error;

    return res.json({ success: true, count: data.length, data });
  } catch (err) {
    console.error('getMyAppointments error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── POST /api/doctor/prescription ────────────────────────────────────────────
const createPrescription = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patient_id, diagnosis, medicines, advice, follow_up } = req.body;

    if (!patient_id || !diagnosis || !medicines) {
      return res.status(400).json({ success: false, message: 'patient_id, diagnosis, and medicines are required.' });
    }

    const { data: doctor } = await supabase
      .from('doctors')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor profile not found.' });

    const { data, error } = await supabase
      .from('prescriptions')
      .insert([{
        patient_id,
        doctor_id: doctor.id,
        diagnosis,
        medicines,       // store as text or JSON string
        advice: advice || null,
        follow_up: follow_up || null,
      }])
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json({ success: true, message: 'Prescription created.', data });
  } catch (err) {
    console.error('createPrescription error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── PUT /api/doctor/availability ─────────────────────────────────────────────
const updateAvailability = async (req, res) => {
  try {
    const userId = req.user.id;
    const { is_available } = req.body;

    if (typeof is_available !== 'boolean') {
      return res.status(400).json({ success: false, message: 'is_available must be true or false.' });
    }

    const { error } = await supabase
      .from('doctors')
      .update({ is_available })
      .eq('user_id', userId);

    if (error) throw error;

    return res.json({
      success: true,
      message: `Availability set to ${is_available ? 'available' : 'unavailable'}.`,
    });
  } catch (err) {
    console.error('updateAvailability error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getMyPatients, getMyAppointments, createPrescription, updateAvailability };
