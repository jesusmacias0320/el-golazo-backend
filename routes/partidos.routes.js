const express = require('express');
const router = express.Router();
const { obtenerPartidos } = require('../controllers/partidos.controllers');

//La ruta raíz aquí será equivalente a lo que definamos en idex.js
router.get('/', obtenerPartidos);

module.exports = router; 