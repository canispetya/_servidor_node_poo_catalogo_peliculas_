const express = require('express');
const fs = require('fs/promises');
const path = require('path');
// Importamos las clases desde nuestro nuevo archivo
const { PELICULA, SERIE } = require('./clases');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const FILES = {
    pelicula: path.join(__dirname, 'peliculas.txt'),
    serie: path.join(__dirname, 'series.txt')
};

app.use((req, res, next) => {
    const allowedMethods = ['GET', 'POST', 'DELETE'];
    if (!allowedMethods.includes(req.method)) {
        return res.status(405).json({ error: 'Método no permitido. Use GET, POST o DELETE.' });
    }
    next();
});

// GET: Obtener catálogo
app.get('/catalogo', async (req, res) => {
    const { tipo } = req.query;
    if (!FILES[tipo]) return res.status(400).json({ error: 'Tipo inválido' });

    try {
        const data = await fs.readFile(FILES[tipo], 'utf-8');
        const lines = data.split('\n').filter(line => line.trim() !== '');

        // Aquí instanciamos los objetos usando las clases importadas
        const result = lines.map(line => {
            const parts = line.split(',').map(p => p.trim());
            if (tipo === 'pelicula') {
                return new PELICULA(parts[0], parts[1], parts[2]);
            } else {
                return new SERIE(parts[0], parts[1], parts[2]);
            }
        });

        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Error al leer el archivo local' });
    }
});

// POST: Insertar nueva película o serie
app.post('/catalogo', async (req, res) => {
    const { tipo, data } = req.body;
    if (!FILES[tipo]) return res.status(400).json({ error: 'Tipo inválido' });

    // Validación básica de campos
    if (!data || !data.nombre || !data.anio) {
        return res.status(400).json({ error: 'Faltan campos obligatorios (nombre, anio)' });
    }

    let nuevoItem;

    // Instanciamos el objeto según la clase que corresponda
    if (tipo === 'pelicula') {
        if (!data.director) return res.status(400).json({ error: 'Director es obligatorio para películas' });
        nuevoItem = new PELICULA(data.nombre, data.director, data.anio);
    } else {
        if (!data.temporadas) return res.status(400).json({ error: 'Temporadas es obligatorio para series' });
        nuevoItem = new SERIE(data.nombre, data.anio, data.temporadas);
    }

    try {
        // Leemos el contenido actual para manejar mejor el salto de línea
        const content = await fs.readFile(FILES[tipo], 'utf-8');
        const needsNewline = content.length > 0 && !content.endsWith('\n');
        const lineToAppend = (needsNewline ? '\n' : '') + nuevoItem.formatoTexto();

        await fs.appendFile(FILES[tipo], lineToAppend);
        res.status(201).json({ message: 'Agregado con éxito' });
    } catch (err) {
        res.status(500).json({ error: 'Error al procesar el archivo' });
    }
});

// DELETE: Eliminar por nombre (ahora con coincidencia exacta)
app.delete('/catalogo/:nombre', async (req, res) => {
    const { nombre } = req.params;
    const { tipo } = req.query;

    if (!FILES[tipo]) return res.status(400).json({ error: 'Tipo inválido' });

    try {
        const data = await fs.readFile(FILES[tipo], 'utf-8');
        const lines = data.split('\n');
        
        // Filtramos buscando coincidencia exacta en el primer campo (nombre)
        const filtered = lines.filter(line => {
            const itemName = line.split(',')[0].trim();
            return itemName.toLowerCase() !== nombre.toLowerCase();
        });

        if (lines.length === filtered.length) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }

        // Escribimos de vuelta, asegurando que no queden líneas vacías innecesarias
        await fs.writeFile(FILES[tipo], filtered.filter(l => l.trim() !== '').join('\n'));
        res.json({ message: 'Registro eliminado correctamente' });
    } catch (err) {
        res.status(500).json({ error: 'Error al procesar la eliminación' });
    }
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));