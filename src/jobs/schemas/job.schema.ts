import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type JobDocument = HydratedDocument<Job>;

@Schema({ timestamps: true })
export class Job {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  company!: string;

  @Prop({ required: true })
  location!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  requirements!: string;

  @Prop()
  salaryMin?: number;

  @Prop()
  salaryMax?: number;

  @Prop()
  jobType?: string; // full-time, part-time, contract

  @Prop({ default: false })
  remote?: boolean;

  @Prop()
  sourceUrl?: string;

  @Prop({ default: 0 })
  matchScore?: number;
}

export const JobSchema = SchemaFactory.createForClass(Job);
