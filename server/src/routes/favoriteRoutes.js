const router = require('express').Router()
const {auth} = require('../middlewares/authentification')
const {check} = require('../middlewares/authorization')
const FavoriteController = require('../controllers/FavoriteController')

router.use(auth)
router.post('/', check, FavoriteController.inputFavorite)
router.get('/', check, FavoriteController.readFavorite)
router.delete('/', check, FavoriteController.deleteFavorite)

module.exports = router
