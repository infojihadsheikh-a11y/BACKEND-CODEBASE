import UserRepository from '../repositories/user.repository';

export default class UserService {
  static async getAllUsers() {
    return await UserRepository.findAll();
  }
}
