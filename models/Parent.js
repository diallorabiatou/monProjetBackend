const mongoose = require('mongoose');

const ParentSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  telephone: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Parent', ParentSchema);
