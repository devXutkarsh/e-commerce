const express = require('express')
const router = express.Router()

router.get('/productRouter', (req, res) => {
  res.send("productRouter is working..")
})

module.exports = router;