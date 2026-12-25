import { IsNumber, IsString } from "class-validator";
export class SalesObj {
    @IsNumber()
    cash: number;

    @IsString()
    created:string;
    @IsNumber()
    mpesa:number;
    @IsNumber()
    transfered:number;
}
