import { Injectable } from '@nestjs/common';
import { MainBranchDto } from './obj/main_branch.dto/main_branch.dto.js';
import { ConflictException } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
@Injectable()
export class MainBranchService {
    constructor(private readonly db:DbServiceTs){}
    async create(bd: MainBranchDto){
        const v=await this.db.client.schema("butchery_schema").from("main_branch").select("wasted,received,transfered").eq("created",new Date().toLocaleString()).in("meat",[bd.meat.toLowerCase()]);
        console.log(v);
        if(Number(v.data?.length)>0){
            const{data:da,error:er}=await this.db.client.schema("butchery_schema").from("meat_table").select("price").eq("name",bd.meat.toLowerCase());
        if(er){
            throw new Error(er.message)

        }
        console.log(da)
        const {data,error}=await this.db.client.schema("butchery_schema").from("main_branch").upsert({
            meat:bd.meat,
            wasted: bd.wasted+v?.data?.[0].wasted,
            received:bd.received+v?.data?.[0].received,
            closing:bd.sold,
            transfered:bd.transfered+v?.data?.[0].transfered,
            amount:da?.[0].price,
            created: new Date().toLocaleString()
        },{onConflict:"meat,created"}).like("created",new Date().toLocaleString()).select();
        if(Number(error?.code)==23505){
            console.log(error);
            throw new ConflictException("Duplicate stock entry");
        }
        return data;
    }else{
           const{data:da,error:er}=await this.db.client.schema("butchery_schema").from("meat_table").select("price").eq("name",bd.meat.toLowerCase());
        if(er){
            throw new Error(er.message)

        }
        console.log("if")
         const {data,error}=await this.db.client.schema("butchery_schema").from("main_branch").upsert({
            meat:bd.meat,
            wasted: bd.wasted,
            received:bd.received,
            closing:bd.sold,
            transfered:bd.transfered,
            amount:da?.[0].price,
            created: new Date().toLocaleString()
        },{onConflict:"meat,created"}).like("created",new Date().toLocaleString()).select();
        if(Number(error?.code)==23505){
            console.log(error);
            throw new ConflictException("Duplicate stock entry");
        }
        return data;
    }

    }
    async fetch(){
        const{data,error}=await this.db.client.schema("butchery_schema").from("main_branch").select("*").order("created",{ascending:false});
        if(error){
            throw new Error(error.message)
        }
        return data;
    }
}
