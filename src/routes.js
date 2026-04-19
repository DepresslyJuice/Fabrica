const express = require('express');
const router = express.Router();

const librosController = require('./controllers/librosController');
const autoresController = require('./controllers/autoresController');
const prestamosController = require('./controllers/prestamosController');

// Libros
router.get('/libros', librosController.listarLibros);
router.post('/libros', librosController.crearLibro);

// Autores
router.get('/autores', autoresController.listarAutores); // Extra
router.post('/autores', autoresController.crearAutor);

// Préstamos
router.get('/prestamos', prestamosController.listarPrestamos); // Extra
router.post('/prestamos', prestamosController.generarPrestamo);
router.post('/prestamos/:id/devolucion', prestamosController.devolverPrestamo); // Extra

module.exports = router;
