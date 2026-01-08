const userService = require('../services/UserService');

class UserController {
  static async register(req, res, next) {
    try {
      const { email, password } = req.body;
      const token = await userService.register(email, password);
      res.status(201).json({ token });
    } catch (error) {
      next(error);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const token = await userService.login(email, password);
      res.status(200).json({ token });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
