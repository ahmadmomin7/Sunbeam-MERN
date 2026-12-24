
const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 10
})

// 1. Get All Modules
async function getAllModules() {
    try {
        const sql = "SELECT * FROM modules"
        const [rows] = await pool.execute(sql)
        return rows

    } catch (err) {
        console.log("Error :", err)
        return []
    }
}

// 2. Get Module By ID
async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const [rows] = await pool.execute(sql, [moduleId])
        return rows[0] || null

    } catch (err) {
        console.log("Error :", err)
        return null
    }
}

// 3. Get Modules By Course
async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await pool.execute(sql, [courseId])
        return rows

    } catch (err) {
        console.log("Error :", err)
        return []
    }
}

// 4. Create Module
async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`

        const [result] = await pool.execute(sql, [
            courseId,
            moduleName,
            description,
            plannedHours
        ])

        return result.insertId

    } catch (err) {
        console.log("Error :", err)
        return null
    }
}

// 5. Update Module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`

        const [result] = await pool.execute(sql, [
            moduleName,
            description,
            plannedHours,
            moduleId
        ])

        return result.affectedRows

    } catch (err) {
        console.log("Error :", err)
        return 0
    }
}

// 6. Update Module Status
async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [result] = await pool.execute(sql, [status, moduleId])

        return result.affectedRows

    } catch (err) {
        console.log("Error :", err)
        return 0
    }
}

// 7. Delete Module
async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [result] = await pool.execute(sql, [moduleId])

        return result.affectedRows

    } catch (err) {
        console.log("Error :", err)
        return 0
    }
}

// Main Function
async function main() {
    try {

        // 1. Get All Modules
        const r1 = await getAllModules()
        console.log("All Modules:", r1)

        // 2. Get Module By ID
        const r2 = await getModuleById(1)
        console.log("Module By ID:", r2)

        // 3. Get Modules By Course
        const r3 = await getModulesByCourse(1)
        console.log("Modules By Course:", r3)

        // 4. Create Module
        const r4 = await createModule(
            1,
            "Introduction to Java",
            "Basics of Java programming",
            20
        )
        console.log("Inserted Module ID:", r4)

        if (r4 !== null) {

            // 5. Update Module
            const r5 = await updateModule(
                r4,
                "Advanced Java Programming",
                "Learning OOP and advanced Java concepts",
                30
            )
            console.log("Updated Rows:", r5)

            // 6. Update Module Status
            const r6 = await updateModuleStatus(r4, "ongoing")
            console.log("Updated Status Rows:", r6)

            // 7. Delete Module
            // Uncomment only when you want to delete the newly created module.

            // const r7 = await deleteModule(r4)
            // console.log("Deleted Rows:", r7)
        }

    }
    catch (err) {
        console.log("Error:", err)
    }
    finally {
        await pool.end()
    }
}

main()
