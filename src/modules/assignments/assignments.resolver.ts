import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { AssignmentsService } from './assignments.service';
import { Assignment } from '../../entities/assignment.entity';

@Resolver(() => Assignment)
export class AssignmentsResolver {
  constructor(private readonly assignmentsService: AssignmentsService) { }

  @Query(() => [Assignment])
  openShifts() {
    return this.assignmentsService.findOpenShifts();
  }

  @Mutation(() => Assignment)
  assignUserToShift(
    @Args('currentUserId') currentUserId: string,
    @Args('assignmentId') assignmentId: string,
    @Args('userId') userId: string
  ) {
    return this.assignmentsService.assignUserToShift(currentUserId, assignmentId, userId);
  }

  // Admin only
  @Mutation(() => Assignment)
  unassignAssignment(
    @Args('currentUserId') currentUserId: string,
    @Args('assignmentId') assignmentId: string
  ) {
    return this.assignmentsService.unassignAssignment(currentUserId, assignmentId);
  }

  // User only (must be assigned to shift)
  @Mutation(() => Assignment)
  markCannotAttend(
    @Args('currentUserId') currentUserId: string,
    @Args('assignmentId') assignmentId: string,
    @Args('reason') reason: string
  ) {
    return this.assignmentsService.markCannotAttend(currentUserId, assignmentId, reason);
  }
}