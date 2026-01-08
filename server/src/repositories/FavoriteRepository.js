const { Favorite, UserFavorite, User } = require('../models');

class FavoriteRepository {
  async findByMalId(mal_id) {
    return Favorite.findOne({ where: { mal_id } });
  }

  async create(favoriteData) {
    return Favorite.create(favoriteData);
  }

  async findUserFavorite(userId, favoriteId) {
    return UserFavorite.findOne({
      where: {
        UserId: userId,
        FavoriteId: favoriteId
      }
    });
  }

  async addUserFavorite(userId, favoriteId) {
    return UserFavorite.create({
      UserId: userId,
      FavoriteId: favoriteId
    });
  }

  async findAllByUserId(userId) {
    // We can use the association
    const user = await User.findOne({
      where: { id: userId },
      include: Favorite
    });
    return user ? user.Favorites : [];
  }

  async removeUserFavorite(userId, favoriteId) {
    return UserFavorite.destroy({
      where: {
        UserId: userId,
        FavoriteId: favoriteId
      }
    });
  }
  
  // Optional: Clean up orphan favorites? maybe later.
}

module.exports = new FavoriteRepository();
