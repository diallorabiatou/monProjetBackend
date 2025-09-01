const Cours = require('../models/Cours');
const Joi = require('joi');

const coursValidation = (data) => {
  const schema = Joi.object({
    titre: Joi.string().min(3).required(),
    description: Joi.string().optional(),
    enseignantId: Joi.string().required(),
    classeId: Joi.string().required()
  });
  return schema.validate(data);
};

exports.createCours = async (req, res) => {
  const { error } = coursValidation(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const cours = new Cours(req.body);
    const saved = await cours.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCours = async (req, res) => {
  const { page = 1, limit = 10, sort = 'titre' } = req.query;
  try {
    const cours = await Cours.find()
      .populate('enseignantId', 'nom matiere')
      .populate('classeId', 'nom')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    res.json(cours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCoursById = async (req, res) => {
  try {
    const cours = await Cours.findById(req.params.id)
      .populate('enseignantId', 'nom matiere')
      .populate('classeId', 'nom');
    if (!cours) return res.status(404).json({ message: 'Cours non trouvé' });
    res.json(cours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCours = async (req, res) => {
  try {
    const cours = await Cours.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cours) return res.status(404).json({ message: 'Cours non trouvé' });
    res.json(cours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCours = async (req, res) => {
  try {
    const cours = await Cours.findByIdAndDelete(req.params.id);
    if (!cours) return res.status(404).json({ message: 'Cours non trouvé' });
    res.json({ message: 'Cours supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
