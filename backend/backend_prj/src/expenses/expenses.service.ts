import { Injectable, NotFoundException } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
import { ExpenseDto } from './obj/expense.dto/expense.dto.js';
@Injectable()
export class ExpensesService {
    constructor(private readonly client:DbServiceTs){}

    async update(bd:ExpenseDto){
         const d=await this.client.client.schema("butchery_schema").from("expenses").select(
            "wages,gas,packaging,transport,rent,electricity"
         ).eq("created",new Date().toLocaleDateString());
         if(Number(d.data?.length)>0){
        const{data,error}=await this.client.client.schema("butchery_schema").from("expenses").upsert({
        electricity:bd.electricity+d?.data?.[0].electricity,
        wages:bd.wages+d?.data?.[0].wages,
        gas:bd.gas+d?.data?.[0].gas,
        packaging:bd.packaging+d?.data?.[0].packaging,
        transport:bd.transport+d?.data?.[0].transport,
        rent:bd.rent+d?.data?.[0].rent,
        updated:new Date().toLocaleDateString()
        },{onConflict:"created"}).eq("created",new Date().toLocaleDateString()).select();
        
        if(data?.length==0){
            throw new NotFoundException("Could not update record not created")
        }
        if(error){
            throw new Error(error?.message);
        }
        return data;
    }
    else{
         const{data,error}=await this.client.client.schema("butchery_schema").from("expenses").upsert({
        electricity:bd.electricity,
        wages:bd.wages,
        gas:bd.gas,
        packaging:bd.packaging,
        transport:bd.transport,
        rent:bd.rent,
        updated:new Date().toLocaleDateString()
        },{onConflict:"created"}).eq("created",new Date().toLocaleDateString()).select();
        
        if(data?.length==0){
            throw new NotFoundException("Could not update record not created")
        }
        if(error){
            throw new Error(error?.message);
        }
        return data;
    }
    }

    async fetch(){
        const {data,error}=await this.client.client.schema("butchery_schema").from("expenses").select("electricity,packaging,rent,transport,wages,water,total,created,updated")
        .order("created",{ascending:false});
        if(error){
            throw new Error(error.message)
        }
        return data;
    }
}
