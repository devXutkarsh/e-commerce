const express = require('express')
const router = express.Router()

const ownerModel = require("../models/owner-model")
console.log(process.env.NODE_ENV)




if (process.env.NODE_ENV === "development") {
  router.get('/create', async (req, res) => {
    let owners = await ownerModel.find();
    if (owners.length > 0) {
      return res.status(500).send("you don't have permission to create new owner..")
    }
    res.send("we can create owner")
  })
}





module.exports = router;