// middlewares/roleMiddleware.js

module.exports = function (roles) {
  return (req, res, next) => {
    try {
      // Vérifier si l’utilisateur est bien authentifié
      if (!req.user || !req.user.role) {
        return res.status(401).json({ message: "Accès non autorisé" });
      }

      // Vérifier si le rôle est autorisé
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Accès interdit : rôle insuffisant" });
      }

      next();
    } catch (err) {
      console.error("Erreur middleware rôle :", err);
      res.status(500).json({ message: "Erreur serveur middleware rôle" });
    }
  };
};

