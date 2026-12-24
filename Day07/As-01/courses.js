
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

// 1. Get All Courses
async function getAllCourses() {
    try {
        const [rows] = await pool.execute("SELECT * FROM courses")
        return rows
    } catch (err) {
        console.log("Error :", err)
        return []
    }
}

// 2. Get Course By ID
async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await pool.execute(sql, [courseId])
        return rows[0] || null
    } catch (err) {
        console.log("Error :", err)
        return null
    }
}

// 3. Create Course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`

        const [result] = await pool.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        ])

        return result.insertId
    } catch (err) {
        console.log("Error :", err)
        return null
    }
}

// 4. Update Course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses
        SET course_name = ?, description = ?, start_date = ?,
        end_date = ?, total_planned_hours = ?
        WHERE course_id = ?`

        const [result] = await pool.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours,
            courseId
        ])

        return result.affectedRows
    } catch (err) {
        console.log("Error :", err)
        return 0
    }
}

// 5. Update Course Status
async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [result] = await pool.execute(sql, [status, courseId])

        return result.affectedRows
    } catch (err) {
        console.log("Error :", err)
        return 0
    }
}

// 6. Get Courses By Status
async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await pool.execute(sql, [status])

        return rows
    } catch (err) {
        console.log("Error :", err)
        return []
    }
}

// 7. Delete Course
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [result] = await pool.execute(sql, [courseId])

        return result.affectedRows
    } catch (err) {
        console.log("Error :", err)
        return 0
    }
}

// Main Function
async function main() {
    try {
        // 1. Get All Courses
        const r1 = await getAllCourses()
        console.log("All Courses:", r1)

        // 2. Get Course By ID
        const r2 = await getCourseById(1)
        console.log("Course By ID:", r2)

        // 3. Create Course
        const r3 = await createCourse(
            "Java Full Stack",
            "Learning Java and Web Development",
            "2026-12-25",
            "2027-03-25",
            120
        )
        console.log("Inserted Course ID:", r3)

        if (r3 !== null) {

            // 4. Update Course
            const r4 = await updateCourse(
                r3,
                "Advanced Java Full Stack",
                "Updated course description",
                "2026-12-25",
                "2027-04-25",
                150
            )
            console.log("Updated Rows:", r4)

            // 5. Update Course Status
            // const r5 = await updateCourseStatus(r3, "ACTIVE")
const r5 = await updateCourseStatus(r3, "ONGOING")      

            console.log("Updated Status Rows:", r5)

            // 6. Get Courses By Status
            const r6 = await getCoursesByStatus("ACTIVE")
            console.log("Courses By Status:", r6)

            // 7. Delete Course
            // Uncomment only when you want to delete the newly created course.

            // const r7 = await deleteCourse(r3)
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
