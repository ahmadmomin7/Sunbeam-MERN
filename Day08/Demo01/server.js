const express = require('express')
const dotenv = require('dotenv')
dotenv.config()

const app = express()
app.use(express.json())

app.get("/",(req,res) => {
    res.send("Hello from Express JS")
} )

app.get("/greet",(req,res) =>{
    res.send("Good Morning, User!")
})
app.get('/product',(req,res)=>{
    res.json({
        id : 1,
        title : "iphone18 pro",
        price : 18000
    })
})
app.post("/prod",(req,res) =>{
     console.log("new product received:", req.body)
    res.send("Product Saved")
  
})


app.listen(process.env.PORT,(err) =>{
    if(!err)
        console.log("serrver started at port ${process.env.PORT}")
    else
        console.log("server error :",err)
})


