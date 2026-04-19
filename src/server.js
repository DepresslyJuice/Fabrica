const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/', routes);

// Middleware para manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada." });
});

app.listen(PORT, () => {
    console.log(`Servidor de API Biblioteca UTN corriendo en http://localhost:${PORT}`);
});
