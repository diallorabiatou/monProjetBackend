const Parent = require('../models/Parent');
const bcrypt = require('bcryptjs');
const Joi = require('joi');

const parentValidation = (data) => {
  const schema = Joi.object({
    nom: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    telephone: Joi.string().required()
  });
  return schema.validate(data);
};

exports.createParent = async (req, res) => {
  const { error } = parentValidation(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const existing = await Parent.findOne({ email: req.body.email });
  if (existing) return res.status(400).json({ message: 'Email déjà utilisé' });

  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  const parent = new Parent({ ...req.body, password: hashedPassword });

  try {
    const saved = await parent.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getParents = async (req, res) => {
  try {
    const parents = await Parent.find().sort('nom');
    res.json(parents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateParent = async (req, res) => {
  try {
    const parent = await Parent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!parent) return res.status(404).json({ message: 'Parent non trouvé' });
    res.json(parent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteParent = async (req, res) => {
  try {
    const parent = await Parent.findByIdAndDelete(req.params.id);
    if (!parent) return res.status(404).json({ message: 'Parent non trouvé' });
    res.json({ message: 'Parent supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
