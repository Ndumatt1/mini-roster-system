import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from '../../entities/user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) { }

  @Query(() => [User])
  users() {
    return this.usersService.findAll();
  }

  @Query(() => User)
  user(@Args('id') id: string) {
    return this.usersService.findOne(id);
  }

  // Anyone can create a user
  @Mutation(() => User, { nullable: true })
  createUser(@Args('input') input: CreateUserInput) {
    return this.usersService.create(input);
  }

  // Only admin can update users
  @Mutation(() => User)
  updateUser(
    @Args('currentUserId') currentUserId: string,
    @Args('id') id: string,
    @Args('input') input: UpdateUserInput
  ) {
    return this.usersService.update(currentUserId, id, input);
  }

  // Only admin can remove users
  @Mutation(() => Boolean)
  removeUser(
    @Args('currentUserId') currentUserId: string,
    @Args('id') id: string
  ) {
    return this.usersService.remove(currentUserId, id);
  }
}
