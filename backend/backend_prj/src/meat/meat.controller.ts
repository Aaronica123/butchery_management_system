import { Body, Controller, Post,Get } from '@nestjs/common';
import { MeatService } from './meat.service.js';
import { MeatDto } from './obj/meat.dto/meat.dto.js';

@Controller('api/meat')
export class MeatController {
  constructor(private readonly meatService: MeatService) {}

  @Post("create")
  public async Create(@Body() bd:MeatDto ){
    return this.meatService.Create(bd);
  }

  @Get("fetch")
  public async Get(){
    return this.meatService.Get()
  }
}
