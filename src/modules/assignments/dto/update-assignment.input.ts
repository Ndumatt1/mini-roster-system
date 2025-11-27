import { InputType, Field } from '@nestjs/graphql';
import { IsUUID, IsOptional, IsEnum, IsString } from 'class-validator';
import { AssignmentStatus } from '../../../entities/assignment.entity';

@InputType()
export class UpdateAssignmentInput {
  @Field()
  @IsUUID()
  id: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsUUID()
  userId?: string | null;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(AssignmentStatus)
  status?: AssignmentStatus;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  declineReason?: string;
}
