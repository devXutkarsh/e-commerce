const express = require('express')
const router = express.Router()

router.get('/usersRouter', (req, res) => {
  res.send("userRouter is working")
})
module.exports= router;