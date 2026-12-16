import { Injectable } from '@nestjs/common';
import { MainBranchDto } from './obj/main_branch.dto/main_branch.dto.js';
import { ConflictException } from '@nestjs/common';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
@Injectable()
export class MainBranchService {
    constructor(private readonly db:DbServiceTs){}
    async create(bd: MainBranchDto){
        const v=await this.db.client.schema("butchery_schema").from("main_branch").select("wasted,received,sold,transfered").eq("created",new Date().toLocaleString());
        console.log(v);
        const {data,error}=await this.db.client.schema("butchery_schema").from("main_branch").upsert({
            meat:bd.meat,
            wasted: bd.wasted+v?.data?.[0].wasted,
            received:bd.received+v?.data?.[0].received,
            sold:bd.sold+v?.data?.[0].sold,
            transfered:bd.transfered+v?.data?.[0].transfered,
            created: new Date().toLocaleString()
        },{onConflict:"meat,created"}).like("created",new Date().toLocaleString()).select();
        if(Number(error?.code)==23505){
            console.log(error);
            throw new ConflictException("Duplicate stock entry");
        }
        return data;

    }
    async fetch(){
        const{data,error}=await this.db.client.schema("butchery_schema").from("main_branch").select("*");
        if(error){
            throw new Error(error.message)
        }
        return data;
    }
}
