import { IsNotEmpty, IsOptional, IsNumber, IsBoolean, IsIn } from 'class-validator';

export class CreateJobDto {
  @IsNotEmpty()
  title: string;

  @IsNotEmpty()
  company: string;

  @IsNotEmpty()
  location: string;

  @IsNotEmpty()
  description: string;

  @IsNotEmpty()
  requirements: string;

  @IsOptional()
  @IsNumber()
  salaryMin?: number;

  @IsOptional()
  @IsNumber()
  salaryMax?: number;

  @IsOptional()
  @IsIn(['full-time', 'part-time', 'contract'])
  jobType?: string;

  @IsOptional()
  @IsBoolean()
  remote?: boolean;

  @IsOptional()
  sourceUrl?: string;
}
