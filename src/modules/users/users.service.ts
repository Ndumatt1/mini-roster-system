import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  async create(createUserInput: CreateUserInput): Promise<User> {
    const existingUser = await this.userRepo.findOne({ where: { email: createUserInput.email } });
    if (existingUser) throw new BadRequestException('User with this email already exists.');

    const user = this.userRepo.create(createUserInput);
    return this.userRepo.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.userRepo.find();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  async update(currentUserId: string, id: string, updateUserInput: UpdateUserInput): Promise<User> {
    const currentUser = await this.findOne(currentUserId);
    if (currentUser.role !== 'admin') throw new ForbiddenException('Only admins can update users.');

    const user = await this.findOne(id);
    Object.assign(user, updateUserInput);
    return this.userRepo.save(user);
  }

  async remove(currentUserId: string, id: string): Promise<boolean> {
    const currentUser = await this.findOne(currentUserId);
    if (currentUser.role !== 'admin') throw new ForbiddenException('Only admins can delete users.');

    const result = await this.userRepo.delete(id);
    return result.affected > 0;
  }
}
