import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';

import { AuthUser } from '../auth/decorators/auth-user.decorator';
import type { PublicUser } from '../database/schema';
import { UsersService } from './users.service';
import { AuthGuard } from '../auth/guards/auth.guard';
import {
  findAllUsersSchema,
  selectionSchema,
  type SelectionDto,
  userIdsSchema,
  type FindAllUsersDto,
  type UserIdsDto,
} from './schemas/users.schema';

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  public async findAll(
    @AuthUser() actor: PublicUser,
    @Query({ schema: findAllUsersSchema }) query: FindAllUsersDto,
  ) {
    return { ...(await this.usersService.findAll(query)), actor };
  }

  @Get('selection')
  public selection(@Query({ schema: selectionSchema }) query: SelectionDto) {
    return this.usersService.selection(query.search);
  }

  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  public removeUsers(@Body({ schema: userIdsSchema }) dto: UserIdsDto) {
    return this.usersService.removeUsers(dto);
  }

  @Patch('block')
  @HttpCode(HttpStatus.NO_CONTENT)
  public blockUsers(@Body({ schema: userIdsSchema }) dto: UserIdsDto) {
    return this.usersService.setBlockedStatus(dto.userIds, true);
  }

  @Patch('unblock')
  @HttpCode(HttpStatus.NO_CONTENT)
  public unblockUsers(@Body({ schema: userIdsSchema }) dto: UserIdsDto) {
    return this.usersService.setBlockedStatus(dto.userIds, false);
  }

  @Delete('unverified')
  public removeUnverifiedUsers(@AuthUser() actor: PublicUser) {
    return this.usersService.removeUnverifiedUsers(actor.id);
  }
}
