import { Injectable } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
import { MeatDto } from './obj/meat.dto/meat.dto.js';

@Injectable()
export class MeatService {
    constructor(private readonly client:DbServiceTs){}

    public async Create(bd:MeatDto){
        const{data,error}=await this.client.client.schema("butchery_schema").from("meat_table").insert({
            name:bd.name.toLowerCase(),
            price:bd.price
        }).select();
        if(error){
            throw new Error(error.message)

        }
        return data;
    }
    public async Get(){
        const{data,error}=await this.client.client.schema("butchery_schema").from("meat_table").select("*");
        if(error){
            throw new Error(error.message)

        }
        return data;
    }
}
