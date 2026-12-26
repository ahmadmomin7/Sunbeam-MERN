const express=require('express')
require('dotenv').config()
const db = require('../config/db')
const router = express.Router()
const jwt = require('jsonwebtoken')
const {success,error} = require('../util')



router.post("/signin", async (req, res) => {
   
    const {email, password} = req.body
    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [email])
    
    if (rows.length == 0) {
        res.json(error("Invalid email or password"))
        return
    }
    
    const user = rows[0]
    if(user.passwd === password) {
       
        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET)
        res.json(success({token, id: user.id, name: user.name, email: user.email}))
    } else
       
        res.json(error("Invalid email or password"))
})

module.exports = router
