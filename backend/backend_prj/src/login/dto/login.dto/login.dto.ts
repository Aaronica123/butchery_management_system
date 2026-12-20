import { IsAlphanumeric, IsEmail, IsString } from "class-validator";

export class LoginDto {
    @IsEmail()
    email:string;

    @IsString()
    password:string;

    @IsAlphanumeric()
    @IsString()
    role:string;
}
