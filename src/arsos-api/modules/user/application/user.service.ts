import { UserRepository } from '../domain/user.repository';
import { User } from '../domain/user';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  getUser(userId: string): Promise<User> {
    return this.userRepository.getUser(userId);
  }
}
