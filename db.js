const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: 'mysql_fullstack', 
    port: 3306,              
    user: 'root',
    password: 'root',
    database: 'loja_de_carros'
});

module.exports = pool;
