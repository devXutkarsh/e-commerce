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

const expressSession = require('express-session')
const flash = require('connect-flash')


app.use(expressSession({
  resave: false,
  saveUninitialized: false,
  secret: "secretkey"
}))

app.use(flash())

require('dotenv').config()

app.set("view engine", "ejs")
app.use("/", require("./routes/index"))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))
app.use(cookieParser())

app.use('/owners', ownerRouter)
app.use('/products', productRouter)
app.use('/users', userRouter)






app.listen(3000, () => {
  console.log("server is running..")
})