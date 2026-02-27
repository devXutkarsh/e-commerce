const mongoose = require('mongoose')


const OwnerSchema = mongoose.Schema({

  fullName: {
    type: String,
    minLength: 3,
    trim: true
  },

  email: String,
  password: String,
  product: {
    type: Array,
    default: []
  },
  picture: String,
  gstno: String

});


module.exports = mongoose.model('owner', OwnerSchema)