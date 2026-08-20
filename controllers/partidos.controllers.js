const pool = require('../config/db');

const obtenerPartidos = async (req, res) => {
    try{
        const result = await pool.query('SELECT *FROM partidos ORDER BY id ASC');
        res.json(result.rows);
    }catch(error){
        console.error("Error al consultar la base de datos", error.message);
        res.status(500).json({error: 'Error interno del servidor' });
    }
};

module.exports = {
    obtenerPartidos
};