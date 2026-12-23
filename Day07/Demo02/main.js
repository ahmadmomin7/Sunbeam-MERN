const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

// connection pool
const pool = mysql.createPool(
    {
        host : process.env.DB_HOST,
        port : process.env.DB_PORT || 3306,
        user : process.env.DB_USER,
        password : process.env.DB_PASSWORD,
        database : process.env.DB_NAME,
        connectionLimit :15,
        // waitForConnection:true
    }
)

async function getAllusers(){
    try{
        const[rows] = await pool.execute("Select * from users")
        return rows
    }
    catch(err)
    {
        console.log("ERROR :",err)
    }
}

async function getUserByEmail(email){

    try {
        const sql = "select * from users where email = ? "
        const[rows] = await pool.execute(sql,[email])
        return rows[0] || null
    } catch (err) {
        console.log("ERROR :",err)
    }
}

async function updatePassword(userID,newPasswd)
{
    try {
        
       const sql = "UPDATE users SET passwd=? WHERE id=?"
        const [result] = await pool.execute(sql, [newPasswd, userId])
        return result.affectedRows
    } catch (err) {
        console.log("ERROR : ",err)

    }
}

async function main()
{
    try {
        const users  = await getAllusers()
        console.log(users)
        
    } catch (err) {
        console.log("ERROR :",err )
    }
}

main()