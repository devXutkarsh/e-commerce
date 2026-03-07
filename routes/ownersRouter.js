const express = require('express')
const router = express.Router()

const ownerModel = require("../models/owner-model")
console.log(process.env.NODE_ENV)




if (process.env.NODE_ENV === "development") {
  router.post('/create', async (req, res) => {
    let owners = await ownerModel.find();
    // await ownerModel.deleteMany({})
    console.log("woner lenght ", owners.length)


    if (owners.length > 0) {
      return res.status(500).send("you don't have permission to create new owner..")
    }

    let { fullName, email, passowrd } = req.body

    let createdOwner = await ownerModel.create({
      email,
      fullName,
      passowrd
    })

    res.status(201).send(createdOwner)
  })
}

router.get('/admin', (req, res) => {
  res.render('createProduct', {
    success: req.flash('success')
  })
})



module.exports = router;