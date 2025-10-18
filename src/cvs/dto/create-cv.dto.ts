import { IsNotEmpty, MaxLength, IsOptional, IsIn } from 'class-validator';

export class CreateCvDto {
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @IsOptional()
  @IsIn(['en', 'es', 'fr', 'de'])
  language?: string;

  @IsNotEmpty()
  content: string; // JSON string
}
