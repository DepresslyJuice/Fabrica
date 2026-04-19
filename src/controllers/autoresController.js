const db = require('../database');

exports.crearAutor = (req, res) => {
    const { nombre, nacionalidad } = req.body;

    if (!nombre) {
        return res.status(400).json({ error: "El nombre del autor es obligatorio." });
    }

    const nuevoAutor = {
        id: db.getNextAutorId(),
        nombre,
        nacionalidad: nacionalidad || "Desconocida"
    };

    db.autores.push(nuevoAutor);
    res.status(201).json(nuevoAutor);
};

exports.listarAutores = (req, res) => {
    res.status(200).json(db.autores);
};
