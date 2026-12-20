import { Body, Controller, Post } from '@nestjs/common';
import { LoginService } from './login.service.js';
import { LoginDto } from './dto/login.dto/login.dto.js';

@Controller('api/login')
export class LoginController {
  constructor(private readonly loginService: LoginService) {
    
  }
  @Post("/create")
  public async Create(@Body() bd:LoginDto){
    return this.loginService.Create(bd)
  }
}
