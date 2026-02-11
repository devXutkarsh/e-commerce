const mongoose = require('mongoose')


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