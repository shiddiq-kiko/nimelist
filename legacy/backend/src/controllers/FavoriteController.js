const favoriteService = require('../services/FavoriteService');

class FavoriteController {
  static async inputFavorite(req, res, next) {
    try {
      const newFavorite = {
        mal_id: req.body.mal_id,
        title: req.body.title,
        url: req.body.url,
        image_url: req.body.image_url,
        trailer_url: req.body.trailer_url,
        type: req.body.type,
        score: req.body.score,
        synopsis: req.body.synopsis
      };
      
      const favorite = await favoriteService.addFavorite(req.decode.id, newFavorite);
      res.status(201).json(favorite);
    } catch (error) {
      next(error);
    }
  }

  static async readFavorite(req, res, next) {
    try {
      const favorites = await favoriteService.getFavorites(req.decode.id);
      res.status(200).json(favorites);
    } catch (error) {
      next(error);
    }
  }

  static async deleteFavorite(req, res, next) {
    try {
      const mal_id = +req.headers.mal_id;
      await favoriteService.removeFavorite(req.decode.id, mal_id);
      res.status(200).json({ message: "Successfully deleted" }); // Standardized response
    } catch (error) {
      next(error);
    }
  }
}

module.exports = FavoriteController;
