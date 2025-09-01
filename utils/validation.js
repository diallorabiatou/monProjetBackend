const Joi = require('joi');

module.exports = {

  // ==============================
  // Validation inscription (Admin / Enseignant / Parent)
  // ==============================
  registerValidation: (data) => {
    const schema = Joi.object({
      nom: Joi.string().min(3).required(),
      email: Joi.string().email().required(),
      password: Joi.string().min(6).required(),
      role: Joi.string().valid('admin', 'enseignant', 'parent').required()
    });
    return schema.validate(data);
  },

  // ==============================
  // Validation connexion
  // ==============================
  loginValidation: (data) => {
    const schema = Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().required()
    });
    return schema.validate(data);
  },

  // ==============================
  // Validation Élève
  // ==============================
  eleveValidation: (data) => {
    const schema = Joi.object({
      nom: Joi.string().min(2).required(),
      prenom: Joi.string().min(2).required(),
      matricule: Joi.string().optional(), // sera généré automatiquement
      parentId: Joi.string().optional(),  // ObjectId du parent
      classeId: Joi.string().required()   // ObjectId de la classe
    });
    return schema.validate(data);
  },

  // ==============================
  // Validation Parent
  // ==============================
  parentValidation: (data) => {
    const schema = Joi.object({
      nom: Joi.string().min(2).required(),
      prenom: Joi.string().min(2).required(),
      email: Joi.string().email().optional(),
      telephone: Joi.string().min(8).max(15).optional()
    });
    return schema.validate(data);
  },

  // ==============================
  // Validation Classe
  // ==============================
  classeValidation: (data) => {
    const schema = Joi.object({
      nom: Joi.string().min(2).required(),
      niveau: Joi.string().min(2).required()  // ex: CP1, CE2, Terminale
    });
    return schema.validate(data);
  },
  //VALIDATION BULLETIN

  bulletinValidation: (data) => {
  const schema = Joi.object({
    eleveId: Joi.string().required(),
    trimestre: Joi.string().valid("T1", "T2", "T3").required(),
    anneeScolaire: Joi.string().required(),
    matieres: Joi.array().items(
      Joi.object({
        nom: Joi.string().required(),
        note: Joi.number().min(0).max(10).required()  // note sur 10
      })
    ).required()
  });
  return schema.validate(data);
}

};
