const supabase = require('../config/supabase');

// GET all vehicles
exports.getAllVehicles = async (req, res) => {
  try {
    const { data, error } = await supabase.from('vehicles').select('*');
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// GET vehicle by ID
exports.getVehicleById = async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('vehicles').select('*').eq('id', id).single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// CREATE new vehicle
exports.createVehicle = async (req, res) => {
  const { model, plate_number, status } = req.body;
  try {
    const { data, error } = await supabase
      .from('vehicles')
      .insert([{ model, plate_number, status }])
      .select();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// UPDATE vehicle
exports.updateVehicle = async (req, res) => {
  const { id } = req.params;
  const { model, plate_number, status } = req.body;
  try {
    const { data, error } = await supabase
      .from('vehicles')
      .update({ model, plate_number, status })
      .eq('id', id)
      .select();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// DELETE vehicle
exports.deleteVehicle = async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('vehicles').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Vehicle deleted', data });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};
