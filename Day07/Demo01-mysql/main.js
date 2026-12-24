const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

async function displayAllUsers() {
    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            allowPublickeyRetrieval: true
        });

        console.log("Database connected!");

        const [rows] = await db.execute("SELECT * FROM users");

        console.table(rows);

        await db.end();

    } catch (err) {
        console.log("Error:", err.message);
    }
}

console.log("main begins!");
displayAllUsers();
console.log("main goodbye");