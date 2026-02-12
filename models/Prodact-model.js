const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
  image: String,
  name: String,
  price: Number,
  dicount: {
    type: Number,
    default: 0
  },
  bgColor: String,
  panelColor: String,
  textColor: String
})

exports.module = mongoose.connect('product', productSchema)