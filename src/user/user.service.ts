import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/user.dto.js';

@Injectable()
export class UserService {
  private users: CreateUserDto[] = [
    {
      userId: '1',
      userName: 'Nebolisa',
      dateOfBirth: '12-06-2026',
      email: 'test@mailnator.com',
    },
    {
      userId: '2',
      userName: 'Ugochukwu',
      dateOfBirth: '14-06-2026',
      email: 'test1@mailnator.com',
    },
    {
      userId: '3',
      userName: 'Benedict',
      dateOfBirth: '24-06-2026',
      email: 'test2@mailnator.com',
    },
    {
      userId: '4',
      userName: 'Chigozie',
      dateOfBirth: '27-06-2026',
      email: 'test3@mailnator.com',
    },
    {
      userId: '5',
      userName: 'Okafor',
      dateOfBirth: '29-06-2026',
      email: 'test4@mailnator.com',
    },
  ];

  getUsers(dob?: string) {
    if (!dob) return this.users;

    const filteredUser = this.users.find((user) => user.dateOfBirth === dob);

    if (!filteredUser) throw new NotFoundException('User not found');

    return filteredUser;
  }

  createUser(payload: CreateUserDto) {
    this.users.push(payload);

    return {
      message: 'User created successfully',
      data: payload,
    };
  }

  getUserById(id: string) {
    const user = this.users.find((user) => user.userId === id);

    if (!user) throw new NotFoundException('User not found');

    return user;
  }
}
