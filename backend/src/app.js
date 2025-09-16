const express = require('express')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/auth.routes')
const foodRoutes = require('./routes/food.routes')

const app = express()

app.get("/", (req, res) => {
    res.send("Hello world")
})

app.use(cookieParser())
app.use(express.json())

app.use('/api/food', foodRoutes)
app.use('/api/auth', authRoutes)

module.exports = app