import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/user.dto.js';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('/')
  getAllUsers(@Query('dob') dob: string) {
    return this.userService.getUsers(dob);
  }

  @Post('/')
  createUser(@Body() payload: CreateUserDto) {
    return this.userService.createUser(payload);
  }

  @Get('/:userId')
  getUserById(@Param('userId') userId: string) {
    return this.userService.getUserById(userId);
  }
}
