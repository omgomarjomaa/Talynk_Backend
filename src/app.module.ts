import { Module } from '@nestjs/common';

import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://omarjomaa333_db_user:ANrZsZaJRN465RKI@talynk.1bpejey.mongodb.net/?retryWrites=true&w=majority&appName=TALYNK',
    ),
    UsersModule,
  ],
})
export class AppModule {}
