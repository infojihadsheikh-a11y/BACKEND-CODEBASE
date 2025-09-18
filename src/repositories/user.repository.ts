import User from '../models/user.model';

export default class UserRepository {
  static async findAll() {
    return await User.find({});
  }
}
