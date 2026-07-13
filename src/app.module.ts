import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import {MongooseModule} from '@nestjs/mongoose'

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),MongooseModule.forRoot(process.env.MONGODB_URL as string), AuthModule, UserModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
