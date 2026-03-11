const sequelize = require('./config/database');
const Producto = require('./models/producto');

const main = async () => {

    try {

        // sincronizar tabla
        await sequelize.sync();
        console.log('Tabla sincronizada');


        // CREAR PRODUCTO
        const nuevoProducto = await Producto.create({
            nombre: 'Laptop',
            precio: 1200.50
        });

        console.log('Producto creado:', nuevoProducto.toJSON());
        console.table([nuevoProducto.toJSON()]);

        // LEER TODOS
        const productos = await Producto.findAll();

        console.log("Lista de productos:");
        console.table(productos.map(p => p.toJSON()));


        // LEER POR ID
        const producto = await Producto.findByPk(1);

        if (producto) {
            console.log('Producto encontrado:', producto.toJSON());
            console.table([producto.toJSON()]);
        }

        // ACTUALIZAR
        await Producto.update(
            { precio: 1150.00 },
            { where: { id: 1 } }
        );

        console.log('Producto actualizado');

        // ELIMINAR
        await Producto.destroy({
            where: { id: 2 }
        });
        console.log('Producto eliminado');

    } catch (error) {
        console.error('Error:', error);
    }
};

main();