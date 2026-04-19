let libros = [
  {
    id: 1,
    titulo: "Software Engineering",
    isbn: "9780133943030",
    ejemplares: 15
  }
];

let autores = [];
let prestamos = [];

let nextLibroId = 2;
let nextAutorId = 1;
let nextPrestamoId = 1;

module.exports = {
  libros,
  autores,
  prestamos,
  getNextLibroId: () => nextLibroId++,
  getNextAutorId: () => nextAutorId++,
  getNextPrestamoId: () => nextPrestamoId++
};
