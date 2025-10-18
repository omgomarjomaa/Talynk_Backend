import { IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class CreateInterviewDto {
  @IsNotEmpty()
  user: string; // user id

  @IsNotEmpty()
  jobTitle: string;

  @IsOptional()
  questions?: string; // JSON string

  @IsOptional()
  responses?: string; // JSON string

  @IsOptional()
  analysis?: string; // JSON string

  @IsOptional()
  @IsNumber()
  confidenceScore?: number;

  @IsOptional()
  @IsNumber()
  speechScore?: number;

  @IsOptional()
  @IsNumber()
  expressionScore?: number;
}
