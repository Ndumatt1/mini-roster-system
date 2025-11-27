import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Shift } from './shift.entity';

export enum AssignmentStatus {
  OPEN = 'OPEN',
  ASSIGNED = 'ASSIGNED',
  DECLINED = 'DECLINED',
}

registerEnumType(AssignmentStatus, {
  name: 'AssignmentStatus',
});

@ObjectType()
@Entity({ name: 'assignments' })
export class Assignment {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => Shift, { nullable: true })
  @ManyToOne(() => Shift, (shift) => shift.assignments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'shiftId' })
  shift: Shift;


  @Column()
  shiftId: string;

  @Field(() => User, { nullable: true })
  @ManyToOne(() => User, (u) => u.assignments, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'userId' })
  user?: User | null;

  @Field({ nullable: true })
  @Column({ nullable: true })
  userId?: string | null;

  @Field(() => AssignmentStatus)
  @Column({ type: 'enum', enum: AssignmentStatus, default: AssignmentStatus.OPEN })
  status: AssignmentStatus;

  @Field({ nullable: true })
  @Column({ nullable: true })
  declineReason?: string;

  @CreateDateColumn()
  createdAt: Date;
}
