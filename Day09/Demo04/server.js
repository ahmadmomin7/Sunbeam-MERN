const express = require('express')
require('dotenv').config()
const db  = require("./db")
const {success,error} =require("./util")

const app = express()
app.use(express.json())

app.get("/books",async(req,res) => {
    const sql = "select * from books "
    const [rows] = await db.execute(sql)
    if(rows[0])
        res.json(success(rows)) 
    else
        res.json(error("Cannot display books"))
})
app.get("/books/:booksid", async(req,res)=>{
    const sql ="select * from books where id =?"
    const[rows] = await db.execute(sql,[req.params.booksid])
    if(rows[0])
        res.json(success(rows[0]))
    else
        res.json(error("book not found"))
})

app.post("/books",async(req,res) => {
const sql = "insert into books Values(?,?,?,?,?)"
const { id, name, author, subject, price } = req.body
console.log(req.body)
console.log(id, name, author, subject, price)
const [result] = await db.execute(sql,[id,name,author,subject,price])
if (result.affectedRows === 1)
    res.json(success({id : result.insertId,name,author,subject,price}))
else
    res.json(error("Book Not Saved"))
})


app.put("/books/:bookid",async(req,res)=>{
    const sql = "Update books set name = ?,author=?,subject=?,price=? Where id = ?"
    const {name ,author,subject,price} = req.body
    const [result] = await db.execute(sql,[name,author,subject,price,req.params.bookid])
    if(result.affectedRows === 1)
        res.json(success({count: result.affectedRows}))
    else
        res.json(error("Book Not Updated"))


})


app.patch("/books/:bookid/changeprice/:newprice",async(req,res) => {
    const sql = "update books set price = ? where id =? "
    const [result] = await db.execute(sql,[req.params.newprice,req.params.bookid])
    if(result.affectedRows === 1)
        res.json(success({count: result.affectedRows}))
    else
        res.json(error("Book Price Not Updated"))

})

app.delete("/books/:bookid",async(req,res)=>{
    const sql = "Delete FROM books Where id = ?"
    const [result] = await db.execute(sql,[req.params.bookid])
    console.log(result)
console.log(result.affectedRows)
    if(result.affectedRows === 1)
        res.json(success({count: result.affectedRows}))
    else
        res.json(error("Book Not Deleted"))
    

})

app.listen(8000,(err)=>{
    console.log('server started at port ${process.env.PORT}')
})


