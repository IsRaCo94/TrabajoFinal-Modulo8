const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// DB Config
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'rootpassword',
    database: process.env.DB_NAME || 'cv_db',
    port: process.env.DB_PORT || 3306,
    charset: 'utf8mb4'
};

let connection;

function handleDisconnect() {
    console.log('Intentando conectar a la base de datos...');
    connection = mysql.createConnection(dbConfig);

    connection.connect((err) => {
        if (err) {
            console.error('Error al conectar a la base de datos:', err.message);
            console.log('Reintentando conectar en 5 segundos...');
            setTimeout(handleDisconnect, 5000);
        } else {
            console.log('¡Conexión exitosa a la base de datos MySQL!');
        }
    });

    connection.on('error', (err) => {
        console.error('Error de base de datos:', err);
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            handleDisconnect();
        } else {
            throw err;
        }
    });
}

handleDisconnect();

app.get('/', (req, res) => {
    res.json({ status: 'ok' });
});


app.get('/cv', (req, res) => {
    const queryPersona = 'SELECT * FROM persona LIMIT 1';
    const queryFormacion = 'SELECT * FROM formacion WHERE persona_id = ?';

    connection.query(queryPersona, (errPersona, resultsPersona) => {
        if (errPersona) {
            console.error('Error al obtener datos personales:', errPersona);
            return res.status(500).json({ error: 'Error al consultar datos personales en la base de datos' });
        }

        if (resultsPersona.length === 0) {
            return res.status(404).json({ error: 'No se encontraron datos personales' });
        }

        const persona = resultsPersona[0];


        connection.query(queryFormacion, [persona.id], (errFormacion, resultsFormacion) => {
            if (errFormacion) {
                console.error('Error al obtener formación académica:', errFormacion);
                return res.status(500).json({ error: 'Error al consultar formación en la base de datos' });
            }


            const cvResponse = {
                persona: {
                    id: persona.id,
                    nombre: persona.nombre,
                    apellido: persona.apellido,
                    ciudad: persona.ciudad,
                    foto: persona.foto
                },
                formacion: resultsFormacion.map(f => ({
                    id: f.id,
                    titulo: f.titulo,
                    institucion: f.institucion,
                    anio: f.anio
                }))
            };

            res.json(cvResponse);
        });
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
