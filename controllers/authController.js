const userModel = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const generateToken = require('../utils/generateToken.js')

module.exports.registerUser = async (req, res) => {
  try {
    let { email, password, fullName } = req.body

    let user = await userModel.findOne({ email: email })

    if (user) return res.status(401).send("you have already account please login !")


    bcrypt.genSalt(10, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message)
        else {
          let user = await userModel.create({
            email,
            password: hash,
            fullName
          })

          let token = generateToken(user)
          res.cookie('token', token)
          res.send("User is created successfully !")
        }

      });
    });
  } catch (err) {
    console.log(err.message)
    res.status(500).send("Something went wrong")
  }
}

module.exports.loginUser = async (req, res) => {
  let { email, password } = req.body

  let user = await userModel.findOne({ email: email })
  if (!user) return res.send("password and email incoorect !")

  bcrypt.compare(password, user.password, function (err, result) {
    if (result) {
      let token = generateToken(user)
      res.cookie('token', token)
      res.send("user is login !")
    }
    else {
      res.send("email or password is incoorect.")
    }
  })
}

