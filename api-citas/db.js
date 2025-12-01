const mysql = require('mysql2');

const connection = mysql.createConnection(
    {
        host:'localhost',
        user:'root',
        password: 'root',
        database:'citas_medicas'
    }
);
connection.connect((err)=>{
    if(err){
        console.log("Error conectando a mysql: ",err);
        return;
    }
    console.log("Conexion Exitosa a Mysql");
});

module.exports = connection;