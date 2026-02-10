const mongoose = require('mongoose')

mongoose.connect("mongodb://127.0.0.1:27017/scatch")

const userSchema = mongoose.Schema({
  Fullname: String,
  email: String,
  password: String,
  cart: {
    typeof: Array,
    default: []
  },
  isadmin: Boolean,
  orders: {
    typeof: Array,
    default: []
  },
  contact: Number,
  picture: String
})

exports.module = mongoose.model('user', userSchema)