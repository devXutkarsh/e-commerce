const mongoose = require('mongoose')


const OwnerSchema = mongoose.Schema({

  fullName: {
    type: String,
    minLength: 3,
    trim: true
  },

  email: String,
  password: String,
  order: {
    type: Array,
    default: []
  },
  contact: Number,
  picture: String,

});

module.exports = mongoose.model('owner', OwnerSchema)