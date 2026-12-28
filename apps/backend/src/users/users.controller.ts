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
    @Query({ schema: findAllUsersSchema }) query: FindAllUsersDto,
  ) {
    return this.usersService.findAll(query);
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
  @HttpCode(HttpStatus.NO_CONTENT)
  public removeUnverifiedUsers() {
    return this.usersService.removeUnverifiedUsers();
  }
}
