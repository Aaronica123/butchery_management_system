import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient,SupabaseClient } from '@supabase/supabase-js';
import { PurchaseDto } from './obj/purchase.dto/purchase.dto.js';
import { DbServiceTs } from '../db.service.ts/db.service.ts.js';
import { UpdatePurchaseDto } from './obj/update_purchase.dto/update_purchase.dto.js';
@Injectable()
export class PurchaseService {
    
    constructor(private readonly db: DbServiceTs){
        
    }

    async create(bd: PurchaseDto){
        const {data,error}=await this.db.client.schema("butchery_schema").from("purchase").insert({
            first_name:bd.first_name,
            last_name:bd.last_name,
            meat:bd.meat,
            quantity:bd.quantity,
            status:"pending",
            created: new Date().toLocaleString(),
        }).select()
        if(error){
          throw new Error(error?.message)
        }
        return data;
    }
    async data_fetch(){
        const {data,error}=await this.db.client.schema("butchery_schema").from("purchase").select("*").order("created",{ascending:false});
        if(error){
            throw new Error(error.message)
        }
        return data;
    }
    async fetch(){
        const{data,error}=await this.db.client.schema("butchery_schema").from("supplier").select("*");
        if(error){
            throw new Error(error.message);
        }
        return data;
    }
    async update(bd:UpdatePurchaseDto){
        if(bd.state=='paid'){
            const{data,error}=await this.db.client.schema("butchery_schema").from("purchase").update({total_paid:bd.cost,balance:0,completed:new Date().toLocaleDateString()})
            .eq('created',bd.created).in('meat',[bd.meat_type]).select();
            console.log(data);
            console.log(error);
            if(error){
                throw new Error(error.message);
            }
            return data;

        }
        else{
            const{data,error}=await this.db.client.schema("butchery_schema").from("purchase").update({total_paid:((Number(bd.cost)-Number(bd.balance))+Number(bd.paid)),balance:(Number(bd.cost)-Number(bd.paid)),completed:new Date().toLocaleString()})
            .eq('created',bd.created).in('meat',[bd.meat_type]).select();
            console.log(data);
            console.log(error);
            if(error){
                throw new Error(error.message);
            }
            return data;
        }

    }
}
