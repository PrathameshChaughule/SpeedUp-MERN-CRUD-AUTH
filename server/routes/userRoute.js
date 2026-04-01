const express = require('express')
const router = express.Router()
const { API, fetchAllUsers, fetchOneUser, deleteUser, updateUser } = require('../controllers/userControllers')
const verifyToken = require('../middlewares/authMiddleware')
const verifyRoles = require('../middlewares/authorizedRoles')


router.get('/', API)


// fetch all users

router.get('/users', verifyToken, verifyRoles("admin"), fetchAllUsers)


// fetch one user

router.get('/user/:id', verifyToken, verifyRoles("admin"), fetchOneUser)


// delete

router.delete('/user/:id', verifyToken, verifyRoles("admin"), deleteUser)


// update

router.put('/user/:id', verifyToken, verifyRoles("admin"), updateUser)

module.exports = router
