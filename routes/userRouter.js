const express = require('express')
const router = express.Router()
const userModel = require('../models/userModel')

router.get('/', (req, res) => {
  res.send("hey it is working")
  console.log("user model")
})

router.post('/register', async (req, res) => {
  try {
    let { email, password, Fullname } = req.body

    let user = await userModel.create({
      email,
      password,
      Fullname
    })
    res.send(user)
  }
  catch (err) {
    console.log(err.message)
    res.status(500).send("Something went wrong")
  }

})
module.exports = router;