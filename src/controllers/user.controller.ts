import { Request, Response, NextFunction } from 'express';
import UserService from '../services/user.service';

export default class UserController {
  static async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await UserService.getAllUsers();
      res.json({ data: users });
    } catch (err) {
      next(err);
    }
  }
}
