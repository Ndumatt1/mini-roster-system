import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Shift } from '../../entities/shift.entity';
import { Assignment } from '../../entities/assignment.entity';
import { ShiftsService } from './shifts.service';
import { ShiftsResolver } from './shift.resolver';
import { User } from 'src/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Shift, Assignment, User])],
  providers: [ShiftsService, ShiftsResolver],
  exports: [ShiftsService],
})
export class ShiftsModule { }
