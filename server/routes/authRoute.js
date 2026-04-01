const express = require('express')
const { userCreate, login } = require('../controllers/authControllers')
const router = express.Router()


// create user 
router.post('/signup', userCreate)

// login
router.post('/login', login)



module.exports = router