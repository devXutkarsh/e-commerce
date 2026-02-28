const express = require("express")
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')
const bcrypt = require('bcrypt')
const path = require('path')
const app = express()
const userRouter = require('./routes/userRouter')
const productRouter = require('./routes/productRouter')
const ownerRouter = require('./routes/ownersRouter')
const indexRouter = require('./routes/index');
const db = require('./config/mongoose-connectin')

const session = require('express-session')
const flash = require('flash')

require('dotenv').config()

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))
app.use(cookieParser())

app.use('/owners', ownerRouter)
app.use('/products', productRouter)
app.use('/users', userRouter)
app.use('/', indexRouter)

app.get('/', (req, res) => {
  res.send("welcome to the page")
})

app.listen(3000, () => {
  console.log("server is running..")
})