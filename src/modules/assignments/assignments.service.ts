import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Assignment, AssignmentStatus } from '../../entities/assignment.entity';
import { User } from '../../entities/user.entity';
import { Shift } from '../../entities/shift.entity';

@Injectable()
export class AssignmentsService {
  constructor(
    @InjectRepository(Assignment)
    private readonly assignmentRepo: Repository<Assignment>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Shift)
    private readonly shiftRepo: Repository<Shift>,
  ) { }

  async assignUserToShift(currentUserId: string, assignmentId: string, userId: string): Promise<Assignment> {
    const currentUser = await this.userRepo.findOne({ where: { id: currentUserId } });
    if (!currentUser || currentUser.role !== 'admin') throw new ForbiddenException('Only admins can assign users.');
    const assignment = await this.assignmentRepo.findOne({ where: { id: assignmentId } });
    if (!assignment) throw new NotFoundException(`Assignment ${assignmentId} not found`);

    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException(`User ${userId} not found`);

    assignment.user = user;
    assignment.userId = user.id;
    assignment.status = AssignmentStatus.ASSIGNED;
    return this.assignmentRepo.save(assignment);
  }

  async unassignAssignment(currentUserId: string, assignmentId: string): Promise<Assignment> {
    const currentUser = await this.userRepo.findOne({ where: { id: currentUserId } });
    if (!currentUser || currentUser.role !== 'admin') throw new ForbiddenException('Only admins can unassign users.');
    const assignment = await this.assignmentRepo.findOne({ where: { id: assignmentId } });
    if (!assignment) throw new NotFoundException(`Assignment ${assignmentId} not found`);

    assignment.user = null;
    assignment.userId = null;
    assignment.status = AssignmentStatus.OPEN;
    return this.assignmentRepo.save(assignment);
  }

  async markCannotAttend(currentUserId: string, assignmentId: string, reason: string): Promise<Assignment> {
    const assignment = await this.assignmentRepo.findOne({ where: { id: assignmentId }, relations: ['user'] });
    if (!assignment) throw new NotFoundException(`Assignment ${assignmentId} not found`);

    if (!assignment.user || assignment.user.id !== currentUserId) {
      throw new ForbiddenException('You can only mark your own assigned shifts as cannot attend.');
    }

    assignment.status = AssignmentStatus.DECLINED;
    assignment.declineReason = reason;
    return this.assignmentRepo.save(assignment);
  }

  async findOpenShifts(): Promise<Assignment[]> {
    return this.assignmentRepo.find({ where: { status: AssignmentStatus.OPEN }, relations: ['shift'] });
  }
}
