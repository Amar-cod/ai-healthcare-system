const supabase = require('../config/supabase');

// ── GET /api/admin/doctors ───────────────────────────────────────────────────
const getAllDoctors = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('doctors')
      .select(`
        *,
        users ( id, name, email, phone, created_at )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return res.json({ success: true, count: data.length, data });
  } catch (err) {
    console.error('getAllDoctors error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── GET /api/admin/patients ──────────────────────────────────────────────────
const getAllPatients = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('patients')
      .select(`
        *,
        users ( id, name, email, phone, created_at )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return res.json({ success: true, count: data.length, data });
  } catch (err) {
    console.error('getAllPatients error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── PUT /api/admin/doctor/verify/:id ────────────────────────────────────────
// :id = doctors.id (not user_id)
const verifyDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_verified } = req.body;

    // default to true if not sent
    const verified = typeof is_verified === 'boolean' ? is_verified : true;

    const { data, error } = await supabase
      .from('doctors')
      .update({ is_verified: verified })
      .eq('id', id)
      .select()
      .single();

    if (error || !data) return res.status(404).json({ success: false, message: 'Doctor not found.' });

    return res.json({
      success: true,
      message: `Doctor ${verified ? 'verified' : 'unverified'} successfully.`,
      data,
    });
  } catch (err) {
    console.error('verifyDoctor error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── DELETE /api/admin/doctor/:id ─────────────────────────────────────────────
// :id = doctors.id  — deletes doctor profile + user account
const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    // Get user_id first
    const { data: doctor, error: fetchErr } = await supabase
      .from('doctors')
      .select('user_id')
      .eq('id', id)
      .single();

    if (fetchErr || !doctor) return res.status(404).json({ success: false, message: 'Doctor not found.' });

    // Delete doctor profile
    await supabase.from('doctors').delete().eq('id', id);

    // Delete user account
    await supabase.from('users').delete().eq('id', doctor.user_id);

    return res.json({ success: true, message: 'Doctor and associated account deleted.' });
  } catch (err) {
    console.error('deleteDoctor error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── DELETE /api/admin/patient/:id ────────────────────────────────────────────
// :id = patients.id — deletes patient profile + user account
const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: patient, error: fetchErr } = await supabase
      .from('patients')
      .select('user_id')
      .eq('id', id)
      .single();

    if (fetchErr || !patient) return res.status(404).json({ success: false, message: 'Patient not found.' });

    await supabase.from('patients').delete().eq('id', id);
    await supabase.from('users').delete().eq('id', patient.user_id);

    return res.json({ success: true, message: 'Patient and associated account deleted.' });
  } catch (err) {
    console.error('deletePatient error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ── GET /api/admin/stats ─────────────────────────────────────────────────────
const getStats = async (req, res) => {
  try {
    const [
      { count: totalDoctors },
      { count: verifiedDoctors },
      { count: pendingDoctors },
      { count: totalPatients },
      { count: totalAppointments },
    ] = await Promise.all([
      supabase.from('doctors').select('*', { count: 'exact', head: true }),
      supabase.from('doctors').select('*', { count: 'exact', head: true }).eq('is_verified', true),
      supabase.from('doctors').select('*', { count: 'exact', head: true }).eq('is_verified', false),
      supabase.from('patients').select('*', { count: 'exact', head: true }),
      supabase.from('appointments').select('*', { count: 'exact', head: true }),
    ]);

    return res.json({
      success: true,
      data: { totalDoctors, verifiedDoctors, pendingDoctors, totalPatients, totalAppointments },
    });
  } catch (err) {
    console.error('getStats error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAllDoctors, getAllPatients, verifyDoctor, deleteDoctor, deletePatient, getStats };
