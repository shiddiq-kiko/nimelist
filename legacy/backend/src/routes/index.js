const router = require('express').Router()
const favoriteRoutes = require('./favoriteRoutes')
const UserController = require('../controllers/UserController')
const errorHandler = require('../middlewares/errorHandler')

router.post('/register', UserController.register)
router.post('/login', UserController.login)
router.use('/favorites', favoriteRoutes)
router.use(errorHandler)

module.exports = router
