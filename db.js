// // db.js
// const mysql = require('mysql2/promise');

// const db = mysql.createPool({
//     host: 'db',
//     user: 'root',
//     password: 'rahasia123',
//     database: 'dbpompa', // ganti dengan nama database 
// });

// module.exports = db;



// db.js
const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '12345678',
    database: 'dbpompa', // ganti dengan nama database kamu
});

module.exports = db;
