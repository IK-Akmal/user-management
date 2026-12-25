import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { type RegisterDto, registerSchema } from './schemas/register.schema';
import { type LoginDto, loginSchema } from './schemas/login.schema';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  public register(@Body({ schema: registerSchema }) dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  public login(@Body({ schema: loginSchema }) dto: LoginDto) {
    return this.authService.login(dto);
  }
}
