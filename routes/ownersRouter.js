const express = require('express')
const router = express.Router()

const ownerModel = require("../models/owner-model")

if (process.env.NODE_ENV === "development") {
  router.get('/', async (req, res) => {
    let owners = await ownerModel.find();
    if (owners.length > 0) {
      return res.send(500).send("you don't have permission to create new owner..")
    }
    const createdOwner = await ownerModel.create({
      fullName: "Admin Owner",
      email: "admin@test.com",
      password: "12345",
      product: [],
      gstno: "123456"
    })
    res.status(201).send(createdOwner)
  })

}



module.exports = router;