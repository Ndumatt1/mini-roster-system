import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Assignment } from './assignment.entity';


@ObjectType()
@Entity({ name: 'shifts' })
export class Shift {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ type: 'date' })
  date: string; // ISO date string e.g., 2025-11-27

  @Field()
  @Column({ type: 'time' })
  startTime: string; // '09:00:00'

  @Field()
  @Column({ type: 'time' })
  endTime: string; // '17:00:00'

  @Field({ nullable: true })
  @Column({ nullable: true })
  label?: string; // 'Morning', 'Evening'

  @Field({ nullable: true })
  @Column({ nullable: true })
  seriesId?: string; // uuid for repeating group

  @CreateDateColumn()
  createdAt: Date;

  @Field(() => [Assignment], { nullable: true })
  @OneToMany(() => Assignment, (a) => a.shift, { cascade: true })
  assignments: Assignment[];

}
