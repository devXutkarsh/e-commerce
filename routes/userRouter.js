const express = require('express')
const router = express.Router()

router.get('/userRouter', (req, res) => {
  res.send("userRouter is working")
})
module.exports= router;