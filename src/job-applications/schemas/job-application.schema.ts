import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Job } from '../../jobs/schemas/job.schema';
import { Cv } from '../../cvs/schemas/cv.schema';

export type JobApplicationDocument = HydratedDocument<JobApplication>;

@Schema({ timestamps: true })
export class JobApplication {
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  user!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: Job.name, required: true })
  job!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: Cv.name, required: true })
  cv!: Types.ObjectId;

  @Prop({ default: 'applied' })
  status?: string;

  @Prop()
  notes?: string;
}

export const JobApplicationSchema = SchemaFactory.createForClass(JobApplication);
