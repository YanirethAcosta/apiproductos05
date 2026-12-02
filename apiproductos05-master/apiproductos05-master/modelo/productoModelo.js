const conexion = require('./conexion/conexion');

// Modelo de Producto
class ProductoModelo{
    static obtenerProductos(callback){
        const query = 'SELECT * FROM productos';
        conexion.query(query, (error, response)=>{
            if(error){
                callback(error, null);
                return;
            }
            callback(null, response, {message: 'Consulta exitosa'});
        })
    }

    static obtenerIdProducto(id, callback){
        const query = 'SELECT * FROM productos WHERE id = ?';
        conexion.query(query, [id], (error, response)=>{
            if(error){
                callback(error, null);
                return;
            }
            callback(null, response, {message: 'Consulta exitosa'});
        })
    }

    static obtenerPorProducto(producto, callback){
        const query = 'SELECT * FROM productos WHERE producto = ?';
        conexion.query(query, [producto], (error, response)=>{
            if(error){
                callback(error, null);
                return;
            }
            callback(null, response, {message: 'Consulta exitosa'});
        })
    }

    static crearProducto(producto, callback){
        const query = 'INSERT INTO productos SET ?';
        conexion.query(query, [producto], (error, response)=>{
            if(error){
                callback(error, null);
                return;
            }
            callback(null, response, {message: 'Producto creado'});
        })
    }

    static actualizarProducto(producto, callback){
        const query = 'UPDATE productos SET ? WHERE id = ?';
        conexion.query(query, [producto, producto.id], (error, response)=>{
            if(error){
                callback(error, null);
                return;
            }
            callback(null, response, {message: 'Producto actualizado'});
        })
    }

    static eliminarProducto(id, callback){
        const query = 'DELETE FROM productos WHERE id = ?';
        conexion.query(query, [id], (error, response)=>{
            if(error){
                callback(error, null);
                return;
            }
            callback(null, response, {message: 'Producto eliminado'});
        })
    }
}

module.exports = ProductoModelo;