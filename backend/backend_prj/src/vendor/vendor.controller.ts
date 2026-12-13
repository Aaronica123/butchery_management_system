import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { VendorService } from './vendor.service.js';
import { VendorDto } from './obj/vendor.dto/vendor.dto.js';

@Controller('api/vendor')
export class VendorController {
  constructor(private readonly vendorService: VendorService) {}

  @Post("/create")
  public create(@Body() bd:VendorDto){
    return this.vendorService.create(bd);
   
  }
  @Put("/update")
  public update(@Body() bd:VendorDto){
    return this.vendorService.update(bd);
  }

  @Delete("/delete")
  public delete(@Body() bd:VendorDto){
    return this.vendorService.delete(bd);
  }
}
