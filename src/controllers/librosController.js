const db = require('../database');

exports.listarLibros = (req, res) => {
    res.status(200).json(db.libros);
};

exports.crearLibro = (req, res) => {
    const { titulo, isbn, ejemplares } = req.body;

    if (!titulo || !isbn || ejemplares === undefined) {
        return res.status(400).json({ error: "titulo, isbn y ejemplares son requeridos." });
    }

    if (!/^[0-9]{13}$/.test(isbn)) {
        return res.status(400).json({ error: "El campo ISBN debe tener 13 dígitos numéricos." });
    }

    if (typeof ejemplares !== 'number' || ejemplares < 0) {
        return res.status(400).json({ error: "El campo ejemplares debe ser un número entero mayor o igual a 0." });
    }

    const nuevoLibro = {
        id: db.getNextLibroId(),
        titulo,
        isbn,
        ejemplares
    };

    db.libros.push(nuevoLibro);
    res.status(201).json(nuevoLibro);
};
