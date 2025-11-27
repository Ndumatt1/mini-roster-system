import { InputType, Field } from '@nestjs/graphql';
import { IsDateString, IsNotEmpty, IsOptional, IsString, IsNumber, Min, IsArray, ArrayNotEmpty } from 'class-validator';

@InputType()
export class RepeatInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsNumber()
  count?: number; // number of occurrences

  @Field({ nullable: true })
  @IsOptional()
  @IsNumber()
  intervalDays?: number; // every N days
}

@InputType()
export class CreateShiftInput {
  @Field()
  @IsDateString()
  date: string; // 'YYYY-MM-DD'

  @Field()
  @IsNotEmpty()
  @IsString()
  startTime: string; // '09:00'

  @Field()
  @IsNotEmpty()
  @IsString()
  endTime: string; // '17:00'

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  label?: string;

  @Field(() => RepeatInput, { nullable: true })
  @IsOptional()
  repeat?: RepeatInput;

  /** If admin wants to create an assignment and immediately assign to a user */
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  assignUserId?: string;
}
