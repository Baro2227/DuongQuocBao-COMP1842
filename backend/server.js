const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const uri = 'mongodb+srv://Baro:321Hello@cluster0.zq0hgel.mongodb.net/?appName=Cluster0';

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true, serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("✅ Connected to MongoDB");


    app.listen(3000, () => {
      console.log("🚀 Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
  });


const Task = mongoose.model('Task', {
  name: String,
  completed: Boolean,
  language: String,
  description: String
});



// CREATE
app.post('/tasks', async (req, res) => {
  try {
    const { name, completed, language, description } = req.body; // <-- include description
    const task = new Task({ name, completed, language, description });
    await task.save();
    res.send(task);
  } catch (err) {
    console.error('POST /tasks error:', err);
    res.status(500).send({ error: 'Internal server error' });
  }
});

// READ
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.send(tasks);
  } catch (err) {
    console.error('GET /tasks error:', err);
    res.status(500).send({ error: 'Internal server error' });
  }
});

// UPDATE
app.put('/tasks/:id', async (req, res) => {
  try {
    const updateData = {};
    if (req.body.name !== undefined) updateData.name = req.body.name;
    if (req.body.completed !== undefined) updateData.completed = req.body.completed;
    if (req.body.language !== undefined) updateData.language = req.body.language;
    if (req.body.description !== undefined) updateData.description = req.body.description;

    const task = await Task.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!task) return res.status(404).send({ error: 'Task not found' });
    res.send(task);
  } catch (err) {
    console.error(`PUT /tasks/${req.params.id} error:`, err);
    res.status(500).send({ error: 'Internal server error' });
  }
});

// DELETE
app.delete('/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.send({ message: 'Task deleted' });
  } catch (err) {
    console.error('DELETE /tasks/:id error:', err);
    res.status(500).send({ error: 'Internal server error' });
  }
});

// global error handler (optional but useful)
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).send({ error: 'Internal server error' });
});
