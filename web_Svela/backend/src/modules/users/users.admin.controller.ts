import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { PaginationQueryDto, Roles } from '../../common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

import type { PaginatedResult } from '../../prisma';
import type { UserResponse } from '@sandravela/contracts';

@ApiTags('Admin - Users')
@ApiBearerAuth('jwt')
@Roles('ADMIN')
@Controller('admin/users')
export class UsersAdminController {
  public constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Crear usuario editor o administrador (solo ADMIN)' })
  public async create(@Body() dto: CreateUserDto): Promise<UserResponse> {
    return this.usersService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar usuarios del panel (solo ADMIN)' })
  public async findAll(
    @Query() query: PaginationQueryDto,
  ): Promise<PaginatedResult<UserResponse>> {
    return this.usersService.findAll(query);
  }
}
