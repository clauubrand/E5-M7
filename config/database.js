const { Sequelize } = require('sequelize');

// Crear instancia de conexión
const sequelize = new Sequelize("biblioteca", "postgres", "postgres",
    {host: "localhost",port: 5432, dialect: "postgres"});

    module.exports = sequelize;

// Probar conexión
const conectarDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión a la base de datos exitosa');
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error);
    }
};

conectarDB();

// exportar la conexión
module.exports = sequelize;