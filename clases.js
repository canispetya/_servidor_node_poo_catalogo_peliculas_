// clases.js

class CatalogoItem {
    constructor(nombre, anio) {
        this.nombre = nombre;
        this.anio = anio;
    }

    formatoTexto() {
        throw new Error("El método formatoTexto() debe ser implementado.");
    }
}

class PELICULA extends CatalogoItem {
    constructor(nombre, director, anio) {
        super(nombre, anio);
        this.director = director;
    }

    formatoTexto() {
        return `${this.nombre}, ${this.director}, ${this.anio}`;
    }
}

class SERIE extends CatalogoItem {
    constructor(nombre, anio, temporadas) {
        super(nombre, anio);
        this.temporadas = temporadas;
    }

    formatoTexto() {
        return `${this.nombre}, ${this.anio}, ${this.temporadas}`;
    }
}

// Exportamos las clases para usarlas en el servidor
module.exports = { PELICULA, SERIE };