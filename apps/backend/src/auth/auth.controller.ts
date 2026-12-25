import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { type RegisterDto, registerSchema } from './schemas/register.schema';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  public register(@Body({ schema: registerSchema }) dto: RegisterDto) {
    return this.authService.register(dto);
  }
}
