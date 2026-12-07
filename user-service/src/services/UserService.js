const User = require('../models/User');

class UserService {
  // ---------- STATIC: UserService.createError() works without creating an object ----------
  static createError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
  }

  // ---------- PUBLIC: called from outside (by the controller) ----------
  async createUser(data) {
    this.#validate(data);
    await this.#ensureEmailIsNew(data.email);
    return User.create({ name: data.name, email: data.email });
  }

  async getUserById(id) {
    const user = await User.findByPk(id);
    if (!user) throw UserService.createError('User nahi mila', 404);
    return user;
  }

  // ---------- PRIVATE (#): work only inside this class ----------
  #validate(data) {
    if (!data.name || !data.email) {
      throw UserService.createError('required name and email', 400);
    }
  }

  async #ensureEmailIsNew(email) {
    const existing = await User.findOne({ where: { email } });
    if (existing) throw UserService.createError('Email Allready Exist', 409);
  }
}

module.exports = UserService;
