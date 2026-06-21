import mysql from 'mysql2/promise'

export const pool = mysql.createPool({
    host:'localhost',
    password:'',
    database:'ecommerce',
    user:'root',
    waitForConnections:true,
    connectionLimit:10
})
