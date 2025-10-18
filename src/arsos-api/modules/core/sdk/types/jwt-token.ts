import { JwtPayload } from 'jwt-decode';

export interface JwtTokenPayload extends JwtPayload {
  userId: string;
}
