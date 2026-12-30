const express= require('express')
const db = require('../config/db')
const router = express.Router()
require('dotenv').config()
const{success,error}=require('../util')
const{authenticate} = require('../middleware/auth')

router.get('/',authenticate,authorize("ROLE_CUSTOMER","ROLE_ADMIN"),async(req,res)=>{
    const sql = "Select * from books"
    const[result] = await db.execute(sql)
    res.json(success(result))
})


module.exports = router