import { Adapter } from '../../../core/types/adapter';
import { User } from '../../domain/user';
import { UserDto } from '../dto/user-dto';

export class UserHttpAdapter implements Adapter<User, UserDto> {
  toModel(userDto: UserDto): User {
    return {
      id: userDto.id.id,
      name: userDto.name,
      email: userDto.email,
      locale: this.mapLocale(userDto),
      tenant: userDto.tenantId.id,
      authority: userDto.authority,
    };
  }

  private mapLocale(userDto: UserDto): string {
    try {
      return userDto.additionalInfo.lang.replace('_', '-');
    } catch (error) {
      console.debug(error);
      return 'en-US';
    }
  }
}
