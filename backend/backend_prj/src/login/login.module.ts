import { Module } from '@nestjs/common';
import { LoginService } from './login.service.js';
import { LoginController } from './login.controller.js';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';

@Module({
  controllers: [LoginController],
  providers: [LoginService,DbServiceTs],
})
export class LoginModule {}
