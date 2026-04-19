const db = require('../database');

exports.generarPrestamo = (req, res) => {
    const { id_libro, fecha_inicio, dias_prestamo } = req.body;

    if (!id_libro || !fecha_inicio) {
        return res.status(400).json({ error: "id_libro y fecha_inicio son requeridos." });
    }

    const libro = db.libros.find(l => l.id === id_libro);
    if (!libro) {
        return res.status(404).json({ error: "No se encontró un libro con el id_libro proporcionado." });
    }

    if (libro.ejemplares <= 0) {
        return res.status(400).json({ error: "No hay ejemplares disponibles para préstamo (stock = 0)." });
    }

    // Restamos el ejemplar
    libro.ejemplares -= 1;

    const prestamo = {
        id_prestamo: db.getNextPrestamoId(),
        id_libro,
        fecha_inicio,
        dias_prestamo: dias_prestamo !== undefined ? dias_prestamo : 5,
        devuelto: false
    };

    db.prestamos.push(prestamo);
    res.status(201).json(prestamo);
};

// Extra feature: Devolución
exports.devolverPrestamo = (req, res) => {
    const { id } = req.params;

    const prestamo = db.prestamos.find(p => p.id_prestamo === parseInt(id));
    if (!prestamo) {
        return res.status(404).json({ error: "No se encontró un préstamo con el ID proporcionado." });
    }

    if (prestamo.devuelto) {
        return res.status(400).json({ error: "Este préstamo ya ha sido devuelto." });
    }

    prestamo.devuelto = true;

    // Restauramos el ejemplar al libro
    const libro = db.libros.find(l => l.id === prestamo.id_libro);
    if (libro) {
        libro.ejemplares += 1;
    }

    res.status(200).json({ mensaje: "Préstamo devuelto con éxito", prestamo });
};

exports.listarPrestamos = (req, res) => {
    res.status(200).json(db.prestamos);
};
