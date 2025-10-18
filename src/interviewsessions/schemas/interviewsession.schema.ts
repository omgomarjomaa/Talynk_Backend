import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { User } from '../../users/user.schema';

export type InterviewDocument = HydratedDocument<InterviewSession>;

@Schema({ timestamps: true })
export class InterviewSession {
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  user!: Types.ObjectId;

  @Prop({ required: true })
  jobTitle!: string;

  @Prop()
  questions?: string; // JSON string

  @Prop()
  responses?: string; // JSON string

  @Prop()
  analysis?: string; // JSON string

  @Prop()
  confidenceScore?: number;

  @Prop()
  speechScore?: number;

  @Prop()
  expressionScore?: number;
}

export const InterviewSessionSchema =
  SchemaFactory.createForClass(InterviewSession);
