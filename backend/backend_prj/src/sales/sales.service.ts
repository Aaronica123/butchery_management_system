import { Injectable } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
import { SalesObj } from './obj/sales.obj/sales.obj.js';
@Injectable()
export class SalesService {
    constructor(private readonly db:DbServiceTs){}

   async create(body:SalesObj){
    const d=await this.db.client.schema("butchery_schema").from("sales").select("cash,mpesa,transfered").eq("created",body.created);
    console.log(d)
   if( Number(d.data?.length)>0){
    const{data,error}=await this.db.client.schema("butchery_schema").from("sales").upsert({
        cash:body.cash+((d?.data?.[0].cash)),
        mpesa:body.mpesa+d?.data?.[0].mpesa,
        transfered:body.transfered+((d?.data?.[0].transfered)),
        total:body.cash+((d?.data?.[0].cash))+body.mpesa+d?.data?.[0].mpesa,
        created:body.created
    },{onConflict:"created"}).select()
     if(error){
        throw new Error(error.message)
    }
    return data;
}else{
     const{data,error}=await this.db.client.schema("butchery_schema").from("sales").upsert({
        transfered:body.transfered,
        cash:body.cash,
        mpesa:body.mpesa,
        created:body.created
    },{onConflict:"created"}).select()

    if(error){
        throw new Error(error.message)
    }
    return data;
}
   }
   async fetch(){
    const {data,error}=await this.db.client.schema("butchery_schema").from("sales").select("cash,mpesa,transfered,total,created").order("created",{ascending:false});
    if(error){
        throw new Error(error.message)
    }
    return data;
   }
}
