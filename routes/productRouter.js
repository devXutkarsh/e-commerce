const express = require('express')
const router = express.Router()

const config = require('../config/multer-config');
const upload = require('../config/multer-config');
const productModel = require('../models/Prodact-model')


router.post('/create', upload.single("image"), async (req, res) => {
  let {
    name,
    price,
    discount,
    bgcolor,
    panelcolor,
    textcolor
  } = req.body

  let product = await productModel.create({
    image: req.file.buffer,
    name,
    price,
    discount,
    bgcolor,
    panelcolor,
    textcolor
  })

  res.send(product)
})

module.exports = router;