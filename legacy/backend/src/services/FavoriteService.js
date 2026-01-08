const favoriteRepository = require('../repositories/FavoriteRepository');

class FavoriteService {
  async addFavorite(userId, favoriteData) {
    // 1. Check if favorite exists in DB (Global)
    let favorite = await favoriteRepository.findByMalId(favoriteData.mal_id);
    
    if (!favorite) {
      favorite = await favoriteRepository.create(favoriteData);
    }

    // 2. Check if user already has this favorite
    const existingLink = await favoriteRepository.findUserFavorite(userId, favorite.id);
    if (existingLink) {
      throw { name: "FavoriteFailed", message: `you already add ${favoriteData.title} to your favorite` };
    }

    // 3. Link user to favorite
    await favoriteRepository.addUserFavorite(userId, favorite.id);
    
    return favorite;
  }

  async getFavorites(userId) {
    return favoriteRepository.findAllByUserId(userId);
  }

  async removeFavorite(userId, malId) {
    // Find the favorite first to get its ID
    const favorite = await favoriteRepository.findByMalId(malId);
    if (!favorite) {
        // If it doesn't exist globally, the user certainly doesn't have it.
        return 0; 
    }
    return favoriteRepository.removeUserFavorite(userId, favorite.id);
  }
}

module.exports = new FavoriteService();
