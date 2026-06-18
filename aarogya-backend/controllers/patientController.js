const supabase = require('../config/supabase');

// ── GET /api/patient/profile ─────────────────────────────────────────────────
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: user, error: userErr } = await supabase
      .from('users')
      .select('id, name, email, phone, role, created_at')
      .eq('id', userId)
      .single();

    if (userErr || !user) return res.status(404).json({ success: false, message: 'User not found.' });

    const { data: patient } = await supabase
      .from('patients')
      .select('*')
      .eq('user_id', userId)
      .single();

    return res.json({ success: true, data: { ...user, profile: patient || {} } });
  } catch (err) {
    console.error('getProfile error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── PUT /api/patient/profile ─────────────────────────────────────────────────
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, age, gender, blood_group, address, health_status } = req.body;

    // Update users table
    if (name || phone) {
      const updates = {};
      if (name) updates.name = name;
      if (phone) updates.phone = phone;
      await supabase.from('users').update(updates).eq('id', userId);
    }

    // Upsert patients table
    const profileUpdates = {};
    if (age !== undefined) profileUpdates.age = age;
    if (gender) profileUpdates.gender = gender;
    if (blood_group) profileUpdates.blood_group = blood_group;
    if (address) profileUpdates.address = address;
    if (health_status) profileUpdates.health_status = health_status;

    if (Object.keys(profileUpdates).length > 0) {
      profileUpdates.user_id = userId;
      const { error } = await supabase
        .from('patients')
        .upsert(profileUpdates, { onConflict: 'user_id' });
      if (error) throw error;
    }

    return res.json({ success: true, message: 'Profile updated successfully.' });
  } catch (err) {
    console.error('updateProfile error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── GET /api/patient/appointments ────────────────────────────────────────────
const getAppointments = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: patient } = await supabase
      .from('patients')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!patient) return res.status(404).json({ success: false, message: 'Patient profile not found.' });

    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        doctors ( id, specialization, degree,
          users ( name, email, phone )
        )
      `)
      .eq('patient_id', patient.id)
      .order('date', { ascending: false });

    if (error) throw error;

    return res.json({ success: true, data });
  } catch (err) {
    console.error('getAppointments error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── POST /api/patient/appointments ───────────────────────────────────────────
const bookAppointment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { doctor_id, date, time, type, condition } = req.body;

    if (!doctor_id || !date || !time) {
      return res.status(400).json({ success: false, message: 'doctor_id, date, and time are required.' });
    }

    const { data: patient } = await supabase
      .from('patients')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!patient) return res.status(404).json({ success: false, message: 'Patient profile not found.' });

    const { data, error } = await supabase
      .from('appointments')
      .insert([{
        patient_id: patient.id,
        doctor_id,
        date,
        time,
        type: type || 'general',
        condition: condition || null,
        status: 'pending',
      }])
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json({ success: true, message: 'Appointment booked.', data });
  } catch (err) {
    console.error('bookAppointment error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── GET /api/patient/reports ─────────────────────────────────────────────────
const getReports = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: patient } = await supabase
      .from('patients')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!patient) return res.status(404).json({ success: false, message: 'Patient profile not found.' });

    const { data, error } = await supabase
      .from('reports')
      .select(`
        *,
        doctors ( id,
          users ( name )
        )
      `)
      .eq('patient_id', patient.id)
      .order('date', { ascending: false });

    if (error) throw error;

    return res.json({ success: true, data });
  } catch (err) {
    console.error('getReports error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── GET /api/patient/prescriptions ───────────────────────────────────────────
const getPrescriptions = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: patient } = await supabase
      .from('patients')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!patient) return res.status(404).json({ success: false, message: 'Patient profile not found.' });

    const { data, error } = await supabase
      .from('prescriptions')
      .select(`
        *,
        doctors ( id,
          users ( name )
        )
      `)
      .eq('patient_id', patient.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return res.json({ success: true, data });
  } catch (err) {
    console.error('getPrescriptions error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getProfile, updateProfile, getAppointments, bookAppointment, getReports, getPrescriptions };
