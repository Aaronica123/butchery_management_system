import { Injectable } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
import { VendorDto } from './obj/vendor.dto/vendor.dto.js';
@Injectable()
export class VendorService {
    constructor(private readonly db:DbServiceTs ){};
    
    public async create(body:VendorDto){
        const {data,error}=await this.db.client.schema("butchery_schema").from("supplier").insert({
            first_name:body.first_name,
            last_name:body.last_name,
            amount:body.amount,
            meat:body.meat
        }).select();
        if(data){
            return data;
        };
        if(error){
            throw new Error(error.message);
        }
    }
    public async update(body:VendorDto){
        const{data,error}=await this.db.client.schema("butchery_schema").from("supplier").update({
            amount:body.amount
        }).like('first_name',body.first_name).like('last_name',body.last_name).in('meat',[body.meat]).select();
        if(data){
            return data;
        };
        if(error){
            throw new Error(error.message);
        }
    }
    public async delete(body:VendorDto){
        const{data,error}=await this.db.client.schema("butchery_schema").from("supplier").delete()
        .like('first_name',body.first_name).like('last_name',body.last_name).in('meat',[body.meat]).select();
        if(error){
            throw new Error(error.message);
        };
        return body;
    }
}
