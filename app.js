const connectToMongo = require('./db');
const express = require('express')
const cors = require('cors') 
const mongoose = require('mongoose');
const Blog = require("./models/Blog")


const app = express()
const port = 5000

app.use(cors())

mongoose.set('strictQuery', true);


connectToMongo();




app.use(express.json())



// Available Routes
app.use('/api', require('./routes/blog'))

app.use('/api', require('./routes/auth'))

// app.use('/api/getpost', require('./routes/getPost'))

// app.use('/api/details', require('./routes/user'))



// app.use('/api/notes', require('./routes/notes'))



app.listen(port, () => {
  console.log(`MindNest backend listening at http://localhost:${port}`)
})