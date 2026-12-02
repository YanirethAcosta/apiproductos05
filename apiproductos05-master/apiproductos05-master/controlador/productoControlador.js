const { response } = require('express');
const ProductoModelo = require('../modelo/productoModelo.js');

class ProductoControlador {
    static obtenerProductos(req, res) {
        ProductoModelo.obtenerProductos((error, response, mensaje) => {
            if (error) {
                res.status(500).json({ mensaje: 'Error al obtener los productos' });
            }
            res.status(200).json({ productos: response });
        })
    }

    static obtenerIdProducto(req, res) {
        const { id } = req.params;
        ProductoModelo.obtenerIdProducto(id, (error, response, mensaje) => {
            if (error) {
                return res.status(500).json({ mensaje: 'Error al obtener el producto' });
            }
            res.status(200).json({ producto: response });
        })
    }

    static obtenerPorProducto(req, res) {
        const { producto } = req.params;
        ProductoModelo.obtenerPorProducto(producto, (error, response, mensaje) => {
            if (error) {
                return res.status(500).json({ mensaje: 'Error al obtener el producto' });
            }
            res.status(200).json({ producto: response });
        })
    }

    static crearProducto(req, res) {
        const { producto, valorUnitario, peso, proovedor } = req.body;

        const nProducto = { producto, valorUnitario, peso, proovedor }

        ProductoModelo.crearProducto(nProducto, (error, response, mensaje) => {
            if (error) {
                return res.status(500).json({ mensaje: 'Error al crear el producto' });
            }
            res.status(201).json({ mensaje: 'Producto creado exitosamente', id: response.insertId });
        })
    }

    static actualizarProducto(req, res) {
        const { id } = req.params;
        const { producto, valorUnitario, peso, proovedor } = req.body;

        const nProducto = { producto, valorUnitario, peso, proovedor, id }

        ProductoModelo.actualizarProducto(nProducto, (error, response, mensaje) => {
            if (error) {
                return res.status(500).json({ mensaje: 'Error al actualizar el producto' });
            }
            res.status(200).json({ mensaje: 'Producto actualizado exitosamente' });
        })
    }

    static eliminarProducto(req, res) {
        const { id } = req.params;
        ProductoModelo.eliminarProducto(id, (error, response, mensaje) => {
            if (error) {
                return res.status(500).json({ mensaje: 'Error al eliminar el producto' });
            }
            res.status(200).json({ mensaje: 'Producto eliminado exitosamente' });
        })
    }
}

module.exports = ProductoControlador;