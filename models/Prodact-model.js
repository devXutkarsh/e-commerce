const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
  image: String,
  name: String,
  price: Number,
  dicount: Number,
  bgColor: String,
  panelColor: String,
  textColor: String
})

exports.module = mongoose.connect('product', productSchema)