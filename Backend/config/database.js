const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host:'localhost',
    user: 'root',
    password: 'Damian1317',
    database: 'tin',

});

module.exports = pool;
