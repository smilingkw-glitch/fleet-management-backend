const supabase = require('../config/supabase');

// GET all todos
exports.getTodos = async (req, res) => {
  try {
    const { data, error } = await supabase.from('todos').select('*');
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST new todo
exports.createTodo = async (req, res) => {
  const { title, completed } = req.body;
  try {
    const { data, error } = await supabase
      .from('todos')
      .insert([{ title, completed }])
      .select();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
