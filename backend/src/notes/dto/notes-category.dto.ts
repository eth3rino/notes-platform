import { IsNotEmpty, IsString } from "class-validator";

export class categoryDto {
    @IsString()
    @IsNotEmpty()
    readonly name!: string;
}