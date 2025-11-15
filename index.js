const express = require('express')
const mongoose = require("mongoose")
const PORT = 1000
const app = express()
const blogRouter = require('./routes/blogRouter')
require('dotenv').config()

console.log(process.env.secret);


app.use(express.json())
app.use('/api/v2/blogs', blogRouter)

const start = async() =>{
    try {
        await mongoose.connect(process.env.dbUrl)
        app.listen(PORT, ()=>{
        console.log(`listening on port ${PORT}...and db`);
    })

    } catch (error) {
        console.log(error);
        
    }
}

start()

