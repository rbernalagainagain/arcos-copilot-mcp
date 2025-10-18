import { HttpService } from '@arsos/sdk';
import { UserRepository } from '../../domain/user.repository';
import { UserDto } from '../dto/user-dto';
import { UserHttpAdapter } from '../adapter/user-http.adapter';
import { User } from '../../domain/user';

export class UserHttpRepository implements UserRepository {
  constructor(private readonly http: HttpService) {}

  async getUser(userId: string): Promise<User> {
    const user = await this.http.get<UserDto>(`/api/user/${userId}`);
    return new UserHttpAdapter().toModel(user);
  }
}
