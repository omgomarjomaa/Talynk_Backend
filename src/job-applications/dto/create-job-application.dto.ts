import { IsNotEmpty } from 'class-validator';

export class CreateJobApplicationDto {
  @IsNotEmpty()
  user: string; // user id

  @IsNotEmpty()
  job: string; // job id

  @IsNotEmpty()
  cv: string; // cv id

  status?: string;

  notes?: string;
}
