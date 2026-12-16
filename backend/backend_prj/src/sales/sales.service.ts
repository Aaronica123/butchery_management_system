import { Injectable } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
import { SalesObj } from './obj/sales.obj/sales.obj.js';
@Injectable()
export class SalesService {
    constructor(private readonly db:DbServiceTs){}

   async create(body:SalesObj){
    const d=await this.db.client.schema("butchery_schema").from("sales").select("cash,mpesa").eq("created",new Date().toLocaleString());
    console.log(d)
   if( Number(d.data?.length)>0){
    const{data,error}=await this.db.client.schema("butchery_schema").from("sales").upsert({
        cash:body.cash+((d?.data?.[0].cash)),
        mpesa:body.mpesa+d?.data?.[0].mpesa,
        total:body.cash+((d?.data?.[0].cash))+body.mpesa+d?.data?.[0].mpesa,
        created:new Date().toLocaleString()
    },{onConflict:"created"}).select()
     if(error){
        throw new Error(error.message)
    }
    return data;
}else{
     const{data,error}=await this.db.client.schema("butchery_schema").from("sales").upsert({
        cash:body.cash,
        mpesa:body.mpesa,
        created:new Date().toLocaleString()
    },{onConflict:"created"}).select()

    if(error){
        throw new Error(error.message)
    }
    return data;
}
   }
   async fetch(){
    const {data,error}=await this.db.client.schema("butchery_schema").from("sales").select("*");
    if(error){
        throw new Error(error.message)
    }
    return data;
   }
}
