import { Body, Controller, Get, Put } from '@nestjs/common';
import { PurchaseService } from './purchase.service.js';
import { PurchaseDto } from './obj/purchase.dto/purchase.dto.js';
import { Post } from '@nestjs/common';
import { UseGuards } from '@nestjs/common';
import { AuthGuardTs } from '../guards/auth.guard.ts/auth.guard.ts.js';
import { UpdatePurchaseDto } from './obj/update_purchase.dto/update_purchase.dto.js';
@Controller('api/purchase')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}
  @UseGuards(AuthGuardTs)
  @Post("/create")
  create(@Body() bd: PurchaseDto){
    return this.purchaseService.create(bd);
  }

  @Get("/fetch")
  fetch(){
   return this.purchaseService.fetch();
  }
  @Get("/data_fetch")
  data_fetch(){
    return this.purchaseService.data_fetch();
  }
  @Put("/update" )
  updat(@Body() bd:UpdatePurchaseDto){
    return this.purchaseService.update(bd);
  }
}
