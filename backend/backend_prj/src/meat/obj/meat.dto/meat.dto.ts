import { IsAlphanumeric, IsNumber } from "class-validator";

export class MeatDto {
    @IsAlphanumeric()
    name:string;

    @IsNumber()
    price:number;
}
