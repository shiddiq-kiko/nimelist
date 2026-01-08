const userRepository = require('../repositories/UserRepository');
const { comparePassword } = require('../utils/bcrypt');
const { createToken } = require('../utils/jwt');

class UserService {
  async register(email, password) {
    const newUser = { email, password };
    const user = await userRepository.create(newUser);
    
    const userToToken = {
      id: user.id,
      user: user.email
    };
    return createToken(userToToken);
  }

  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    
    if (!user) {
      throw { name: "LoginError", message: "wrong email / password" };
    }

    const isPasswordValid = comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw { name: "LoginError", message: "wrong email / password" };
    }

    const userToToken = {
      id: user.id,
      user: user.email
    };
    return createToken(userToToken);
  }
}

module.exports = new UserService();
