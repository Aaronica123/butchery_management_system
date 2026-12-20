import { Injectable } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
import { LoginDto } from './dto/login.dto/login.dto.js';

@Injectable()
export class LoginService {
    constructor (private readonly client:DbServiceTs){}

    public async Create(bd:LoginDto){
        const {data,error}=await this.client.client.auth.admin.createUser({email:bd.email,email_confirm:true,password:bd.password
            ,user_metadata:{role:bd.role}
        })
        if(error){
            throw new Error(error.message)
        }
        return data;

    }
}
