import { IsDateString, IsNumber, IsString } from "class-validator";
export class UpdatePurchaseDto {
    @IsNumber()

    paid: Number;

    @IsString()
    state: String;

    @IsNumber()
    cost:Number;

    @IsString()
    @IsDateString()
    created:Date;

    @IsString()
    meat_type:String;
}
