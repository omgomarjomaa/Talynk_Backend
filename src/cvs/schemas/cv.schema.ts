import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { User } from '../../users/user.schema';

export type CvDocument = HydratedDocument<Cv>;

@Schema({ timestamps: true })
export class Cv {
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  user!: Types.ObjectId;

  @Prop({ required: true })
  title!: string;

  @Prop({ default: 'en' })
  language!: string;

  @Prop({ required: true })
  content!: string; // JSON string
}

export const CvSchema = SchemaFactory.createForClass(Cv);
