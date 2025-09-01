const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const Joi = require('joi');

const adminValidation = (data) => {
  const schema = Joi.object({
    nom: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  });
  return schema.validate(data);
};

exports.getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find().sort('nom');
    res.json(admins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAdmin = async (req, res) => {
  try {
    if(req.body.password){
      req.body.password = await bcrypt.hash(req.body.password, 10);
    }
    const admin = await Admin.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!admin) return res.status(404).json({ message: 'Admin non trouvé' });
    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByIdAndDelete(req.params.id);
    if (!admin) return res.status(404).json({ message: 'Admin non trouvé' });
    res.json({ message: 'Admin supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
