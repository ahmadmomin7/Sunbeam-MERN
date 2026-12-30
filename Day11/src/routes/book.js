const express = require('express')
const db = require('../config/db')
const router = express.Router()
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '../../.env') })
const {success, error} = require('../util')
const {authenticate, authorize} = require('../middleware/auth')

router.get("/", authenticate, authorize("ROLE_CUSTOMER", "ROLE_ADMIN"), async(req, res) => {
    const sql = "SELECT * FROM books"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

router.patch("/:bookid/changeprice/:newprice", authenticate, authorize("ROLE_ADMIN"), async(req, res) => {
    const sql = "UPDATE books SET price=? WHERE id=?"
    const [results] = await db.execute(sql, [req.params.newprice, req.params.bookid])
    res.json(success(`Books updated: ${results.affectedRows}`))
})

module.exports = router