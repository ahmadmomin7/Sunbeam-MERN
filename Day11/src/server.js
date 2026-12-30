const express = require('express')
const path = require('path')
require('dotenv').config({
    path: path.join(__dirname, '../.env')
})

const { success, error } = require('./util')
const usersRouter = require('./routes/users')
const booksRouter = require('./routes/book')

const app = express()
app.use(express.json())
app.use('/users', usersRouter)
app.use('/books', booksRouter)

app.use((err, req, res, next) => {
    console.log("Error : ", err)
    res.json(error(err.message))
})

process.on('unhandledRejection', (err) => {
    console.error("Unhandled Rejection:", err)
})

process.on('uncaughtException', (err) => {
    console.error("Uncaught Exception:", err)
})

const server = app.listen(8000, () => {
    console.log(`server started at port ${process.env.PORT || 8000}`)
})

server.on('error', (err) => {
    console.error("Server error:", err.message)
})