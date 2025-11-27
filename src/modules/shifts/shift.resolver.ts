import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ShiftsService } from './shifts.service';
import { Shift } from '../../entities/shift.entity';
import { CreateShiftInput } from './dto/create-shift.input';

@Resolver(() => Shift)
export class ShiftsResolver {
  constructor(private readonly shiftsService: ShiftsService) { }

  @Query(() => [Shift])
  shifts() {
    return this.shiftsService.findAll();
  }

  @Query(() => Shift)
  shift(@Args('id') id: string) {
    return this.shiftsService.findById(id);
  }

  // Only admin can create shifts
  @Mutation(() => [Shift])
  createShift(
    @Args('currentUserId') currentUserId: string,
    @Args('input') input: CreateShiftInput
  ) {
    return this.shiftsService.createShift(currentUserId, input);
  }

  // Only admin can delete shifts
  @Mutation(() => Boolean)
  deleteShift(
    @Args('currentUserId') currentUserId: string,
    @Args('id') id: string
  ) {
    return this.shiftsService.deleteShift(currentUserId, id);
  }
}
