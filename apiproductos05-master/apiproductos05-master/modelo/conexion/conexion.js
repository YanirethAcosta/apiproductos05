const mysql = require('mysql');

// Configuración de la conexión a la base de datos
const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'consumoreact'
});

// Establecer la conexión
conexion.connect((error) => {
    if(error) {
        console.error('Error de conexión: ' + error.stack);
        return;
    }
    console.log('Conectado a la base de datos MySQL. ID de conexión: ' + conexion.threadId);
});

module.exports = conexion;