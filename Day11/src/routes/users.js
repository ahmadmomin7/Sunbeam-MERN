const path = require('path')
const express = require('express')
require('dotenv').config({ path: path.join(__dirname, '../../.env') })
const db = require('../config/db')
const router = express.Router()
const jwt = require('jsonwebtoken')
const { success, error } = require('../util')
const { authenticate, authorize } = require('../middleware/auth')
const bcrypt = require('bcrypt')
const { sign } = require('crypto')

// ---------------------------------------RESETPASSWD--------------------------

router.patch("/resetpasswd", async (req, res) => {
    const { email, newPassword } = req.body || {}
    if (!email || !newPassword) {
        return res.json(error("email and newPassword are required"))
    }
    const encPasswd = await bcrypt.hash(newPassword, 10)
    const sql = "UPDATE users SET passwd = ? WHERE email = ?"
    const [rows] = await db.execute(sql, [encPasswd, email])
    if (rows.affectedRows === 0) {
        return res.json(error("User not found"))
    }
    res.json(success("Password encrypted and updated"))
})

                                                    // --  SIGN-UP

router.post("/signup", async (req, res) => {
    const { name, email, password, role } = req.body || {}
    if (!name || !email || !password) {
        return res.json(error("Name, email, and password are required"))
    }
    const encPasswd = await bcrypt.hash(password, 10)
    const sql = "INSERT INTO users (name, email, passwd, role) VALUES (?, ?, ?, ?)"
    const [result] = await db.execute(sql, [name, email, encPasswd, role || "ROLE_USER"])
    res.json(success({ id: result.insertId, name, email }))
})

                                                    // -- SIGN-IN

router.post("/signin", async (req, res) => {
    const { email, password } = req.body || {}
    if (!email || !password) {
        return res.json(error("Email and password are required"))
    }

    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [email])

    if (rows.length == 0) {
        return res.json(error("Invalid email or password"))
    }

    const user = rows[0]
    let isMatched = false

    if (user.passwd && user.passwd.startsWith("$2")) {
        isMatched = await bcrypt.compare(password, user.passwd)
    } else if (password === user.passwd) {
        isMatched = true
        const encPasswd = await bcrypt.hash(password, 10)
        await db.execute("UPDATE users SET passwd = ? WHERE id = ?", [encPasswd, user.id])
    }

    if (isMatched) {
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET)
        res.json(success({ token, id: user.id, name: user.name, email: user.email }))
    } else {
        res.json(error("Invalid email or password"))
    }
})
                                // -------------------------GET PROFILE BY ID------------------------

router.get("/profile", authenticate, async (req, res) => {
    const sql = "select * from users where id = ?"
    const [rows] = await db.execute(sql, [req.user.id])
    const user = { ...rows[0], passwd: "*********" }
    res.json(user)
})

module.exports = router
