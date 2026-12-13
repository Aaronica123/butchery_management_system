import { IsAlphanumeric, IsNumber, IsString, Min } from "class-validator";

export class VendorDto {
    @IsString()
    @IsAlphanumeric()
    first_name:string;

    @IsString()
    @IsAlphanumeric()
    last_name:string;

    @IsString()
    @IsAlphanumeric()
    meat:string;

    @IsNumber()
    @Min(1)
    amount:number;
}
