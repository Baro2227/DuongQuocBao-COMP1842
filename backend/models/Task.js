const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  name: String,
  language: String // ✅ Thêm field mới
});

module.exports = mongoose.model('Task', TaskSchema);
