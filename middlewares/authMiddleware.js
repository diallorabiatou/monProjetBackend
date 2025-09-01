const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/env");

module.exports = function (req, res, next) {
  if (!JWT_SECRET) {
    return res.status(500).json({ message: "Clé secrète JWT manquante" });
  }

  const token =
    req.headers["authorization"]?.split(" ")[1] || req.headers["x-access-token"];

  if (!token) {
    return res.status(401).json({ message: "Accès refusé : token manquant" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expiré, reconnectez-vous" });
    }
    res.status(401).json({ message: "Token invalide" });
  }
};
