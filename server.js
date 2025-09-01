const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');
const { PORT } = require('./config/env');

const authRoutes = require('./routes/authRoutes');
const eleveRoutes = require('./routes/eleveRoutes');
const parentRoutes = require('./routes/parentRoutes');
const enseignantRoutes = require('./routes/enseignantRoutes');
const adminRoutes = require('./routes/adminRoutes');
const coursRoutes = require('./routes/coursRoutes');
const classeRoutes = require('./routes/classeRoutes');
const emploiRoutes = require("./routes/emploiRoutes");
const bulletinRoutes = require("./routes/bulletinRoutes");
const paiementRoutes = require("./routes/paiementRoutes")


const app = express();
connectDB();

app.use(cors());
app.use(helmet());
app.use(express.json());



// Routes
app.use('/api/auth', authRoutes);
app.use("/api/emplois", emploiRoutes);
app.use('/api/eleves', eleveRoutes);
app.use('/api/parents', parentRoutes);
app.use('/api/enseignants', enseignantRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/cours', coursRoutes);
app.use('/api/classes', classeRoutes);
app.use('/api/bulletin',bulletinRoutes);
app.use('/api/paiement',paiementRoutes);
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
