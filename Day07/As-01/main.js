
const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

// Connection Pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 15
})

// Get All Users
async function getAllUsers() {
    try {
        const [rows] = await pool.execute("select * from users")
        return rows
    } catch (err) {
        console.log("Error:", err)
    }
}

// Get User By ID
async function getUsersById(userId) {
    try {
        const sql = "select * from users where id = ?"
        const [result] = await pool.execute(sql, [userId])

        return result[0] || null
    } catch (err) {
        console.log("Error:", err)
    }
}

// Get User By Email
async function getUsersByEmail(email) {
    try {
        const sql = "select * from users where email = ?"
        const [result] = await pool.execute(sql, [email])

        return result[0] || null
    } catch (err) {
        console.log("Error:", err)
    }
}

// Create User
async function createUser(name, passwd, email, mobile, birth, address, role) {
    try {
        const sql = "insert into users(name, passwd, email, mobile, birth, address, role) values (?, ?, ?, ?, ?, ?, ?)"

        const [result] = await pool.execute(sql, [
            name, passwd, email, mobile, birth, address, role
        ])

        return result.insertId
    } catch (err) {
        console.log("Error:", err)
    }
}

// Update User
async function updateUser(userId, name, mobile, address, role) {
    try {
        const sql = "update users set name = ?, mobile = ?, address = ?, role = ? where id = ?"

        const [result] = await pool.execute(sql, [
            name, mobile, address, role, userId
        ])

        return result.affectedRows
    } catch (err) {
        console.log("Error:", err)
    }
}

// Update User Status
// Not implemented because your users table
// does not currently have a status column.

// Delete User
async function deleteUser(userId) {
    try {
        const sql = "delete from users where id = ?"
        const [result] = await pool.execute(sql, [userId])

        return result.affectedRows
    } catch (err) {
        console.log("Error:", err)
    }
}

// Main Function
async function main() {
    try {

        // Get All Users
        const r1 = await getAllUsers()
        console.log("All Users:", r1)

        // Get User By Email
        const r2 = await getUsersByEmail("admin@gmail.com")
        console.log("User By Email:", r2)

        // Get User By ID
        const r3 = await getUsersById(1)
        console.log("User By ID:", r3)

        // Create User
        const r4 = await createUser(
            "Ahmad",
            "ahmad@123",
            "ahmad165@example.com",
            "9876543210",
            "2004-05-15",
            "Pune, Maharashtra, India",
            "ROLE_CUSTOMER"
        )

        console.log("Inserted User ID:", r4)

        // Update User
        const r5 = await updateUser(
            3,
            "Ahmad Momin",
            "9876543210",
            "Pune, Maharashtra, India",
            "ROLE_CUSTOMER"
        )

        console.log("Updated Rows:", r5)

        // Delete User
        // Uncomment only when you want to delete a user.
        // const r6 = await deleteUser(5)
        // console.log("Deleted Rows:", r6)

    } finally {
        await pool.end()
    }
}

main()
