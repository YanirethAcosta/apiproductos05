const ProductoControlador = require('../controlador/productoControlador.js');
const express = require('express');
const router = express.Router();

router.get('/productos', ProductoControlador.obtenerProductos);
// Colocar la ruta específica antes de la ruta con parámetro genérico
router.get('/productos/producto/:producto', ProductoControlador.obtenerPorProducto);
router.get('/productos/:id', ProductoControlador.obtenerIdProducto);
router.post('/productos', ProductoControlador.crearProducto);
router.put('/productos/:id', ProductoControlador.actualizarProducto);
router.delete('/productos/:id', ProductoControlador.eliminarProducto);

module.exports = router;