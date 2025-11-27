import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Shift } from '../../entities/shift.entity';
import { Assignment, AssignmentStatus } from '../../entities/assignment.entity';
import { CreateShiftInput, RepeatInput } from './dto/create-shift.input';
import { v4 as uuidv4 } from 'uuid';
import { User } from 'src/entities/user.entity';

@Injectable()
export class ShiftsService {
  constructor(
    @InjectRepository(Shift)
    private readonly shiftRepo: Repository<Shift>,
    @InjectRepository(Assignment)
    private readonly assignmentRepo: Repository<Assignment>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  private generateDates(inputDate: string, repeat?: RepeatInput): string[] {
    const dates: string[] = [];
    if (repeat && repeat.count && repeat.intervalDays) {
      let current = new Date(inputDate);
      for (let i = 0; i < repeat.count; i++) {
        dates.push(current.toISOString().slice(0, 10));
        current.setDate(current.getDate() + repeat.intervalDays);
      }
    } else {
      dates.push(inputDate);
    }
    return dates;
  }

  async createShift(currentUserId: string, input: CreateShiftInput): Promise<Shift[]> {
    const currentUser = await this.userRepo.findOne({ where: { id: currentUserId } });
    if (!currentUser || currentUser.role !== 'admin') throw new ForbiddenException('Only admins can create shifts.');
    const { date, startTime, endTime, label, repeat, assignUserId } = input;
    if (startTime >= endTime) throw new BadRequestException('startTime must be before endTime');

    const seriesId = repeat ? uuidv4() : null;
    const dates = this.generateDates(date, repeat);

    const createdShifts: Shift[] = [];

    for (const d of dates) {
      const shift = this.shiftRepo.create({ date: d, startTime, endTime, label, seriesId });
      await this.shiftRepo.save(shift);

      const assignment = this.assignmentRepo.create({
        shift,
        status: assignUserId ? AssignmentStatus.ASSIGNED : AssignmentStatus.OPEN,
        userId: assignUserId ?? null,
      });
      await this.assignmentRepo.save(assignment);

      createdShifts.push(shift);
    }

    return createdShifts;
  }

  async findAll(): Promise<Shift[]> {
    return this.shiftRepo.find({ relations: ['assignments'] });
  }

  async findById(id: string): Promise<Shift> {
    return this.shiftRepo.findOne({ where: { id }, relations: ['assignments'] });
  }

  async deleteShift(currentUserId: string, id: string): Promise<boolean> {
    const currentUser = await this.userRepo.findOne({ where: { id: currentUserId } });
    if (!currentUser || currentUser.role !== 'admin') throw new ForbiddenException('Only admins can delete shifts.');

    const result = await this.shiftRepo.delete(id);
    return result.affected > 0;
  }
}
