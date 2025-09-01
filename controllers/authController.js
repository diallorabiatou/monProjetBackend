const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { JWT_SECRET } = require('../config/env');
const { registerValidation } = require('../utils/validation');

exports.registerAdmin = async (req, res) => {
  const { error } = registerValidation(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const existing = await Admin.findOne({ email: req.body.email });
  if (existing) return res.status(400).json({ message: 'Email déjà utilisé' });

  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  const admin = new Admin({ ...req.body, password: hashedPassword });
  await admin.save();

  res.status(201).json({ message: 'Admin créé avec succès' });
};

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(400).json({ message: 'Email ou mot de passe invalide' });

  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) return res.status(400).json({ message: 'Email ou mot de passe invalide' });

  const token = jwt.sign({ id: admin._id, role: 'admin' }, JWT_SECRET, { expiresIn: '1d' });
  res.json({ token });
};
