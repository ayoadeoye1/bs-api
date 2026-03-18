import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class AuthService {
  constructor(
    private db: DatabaseService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: any) {
    const user = this.db.getStaffByEmail(loginDto.email);
    if (user && user.password === loginDto.password) {
      const payload = { email: user.email, sub: user.id, role: user.role };
      return {
        access_token: this.jwtService.sign(payload),
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      };
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  logout(token: string) {
    this.db.blacklistToken(token);
    return { message: 'Logged out successfully' };
  }
}
