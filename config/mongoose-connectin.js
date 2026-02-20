const mongoose = require('mongoose')
const dbgr = require('debug')('development:mongoose')
// console.log(dbgr)

const config=require("config")

mongoose.connect(`${config.get("MONGOOSE_URL")}/scatch`)
  .then(() => {
    console.log("hello")
    dbgr("connected ..")
  })
  .catch((err) => {
    dbgr(err)``
  })

module.exports = mongoose.connection