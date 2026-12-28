import { promisify } from 'node:util';
import type { Request, Response } from 'express';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';

import { SESSION_COOKIE_NAME } from '../config/session.config';
import type { PublicUser } from '../database/schema';

import { AuthService } from './auth.service';
import { type LoginDto, loginSchema } from './schemas/login.schema';
import { type RegisterDto, registerSchema } from './schemas/register.schema';
import {
  type VerifyEmailDto,
  verifyEmailSchema,
} from './schemas/verify-email.schema';

import { AuthGuard } from './guards/auth.guard';
import { AuthUser } from './decorators/auth-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  public register(@Body({ schema: registerSchema }) dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  public async login(
    @Body({ schema: loginSchema }) dto: LoginDto,
    @Req() req: Request,
  ) {
    const user = await this.authService.login(dto);

    await promisify(req.session.regenerate.bind(req.session))();
    req.session.userId = user.id;

    await promisify(req.session.save.bind(req.session))();

    return user;
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    await promisify(req.session.destroy.bind(req.session))();

    res.clearCookie(SESSION_COOKIE_NAME, {
      path: '/',
    });
  }
  @Get('verify-email')
  @HttpCode(HttpStatus.NO_CONTENT)
  public verifyEmail(
    @Query({ schema: verifyEmailSchema }) query: VerifyEmailDto,
  ) {
    return this.authService.verifyEmail(query);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  public getMe(@AuthUser() user: PublicUser) {
    return user;
  }
}
