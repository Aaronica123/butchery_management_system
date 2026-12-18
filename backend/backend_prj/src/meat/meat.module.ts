import { Module } from '@nestjs/common';
import { MeatService } from './meat.service.js';
import { MeatController } from './meat.controller.js';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';

@Module({
  controllers: [MeatController],
  providers: [MeatService,DbServiceTs],
})
export class MeatModule {}
