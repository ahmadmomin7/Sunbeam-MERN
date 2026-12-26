const express=require('express')
require('dotenv').config()

const {success , error } = require('./util')
const usersRouter=require('./routes/users')
const booksRouter = require('./routes/book')

const app = express()
app.use(express.json())
app.use('/users',usersRouter)
app.use('/books',booksRouter)

app.use((err,req,res,next)=>{
    console.log("Error : ",err)
    res.json(error(err.message))

})

app.listen(process.env.PORT,(err)=>{
    console.log(`server started at port ${process.env.PORT}`)
})