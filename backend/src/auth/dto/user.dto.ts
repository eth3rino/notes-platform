import { IsEmail, IsString, MinLength } from "class-validator";

export class UserDto {
    @IsEmail()
    readonly email!: String;
    @IsString()
    @MinLength(6)
    readonly password!: String; 
}