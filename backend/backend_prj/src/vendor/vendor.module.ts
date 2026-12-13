import { Module } from '@nestjs/common';
import { VendorService } from './vendor.service.js';
import { VendorController } from './vendor.controller.js';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';

@Module({
  controllers: [VendorController],
  providers: [VendorService,DbServiceTs],
})
export class VendorModule {}
