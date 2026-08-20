require('dotenv').config();
const express = require('express');
const cors = require('cors');
const partidosRoutes = require('./routes/partidos.routes');

const app = express();
const PORT = process.env.PORT || 3000;

//Middlewares
app.use(cors()); // Permite peticiones a otros puertos
app.use(express.json()); // Permite recibir datos en formatos JSON

//Aquí conectamos la ruta principal con el archivo de rutas
app.use('/api/partidos', partidosRoutes);
//Ruta de prueba
app.get('/', (req, res) => {
    res.json({mensaje: '¡Microservicio en El Golazo funcionando al 100%!'});
});

//Arrancar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});