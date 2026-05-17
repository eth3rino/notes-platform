import { IsArray, IsNotEmpty, IsOptional, IsString, MaxLength, ValidateNested } from "class-validator";
import { categoryDto } from "./notes-category.dto";
import { Type } from "class-transformer";


export class createNoteDto {

    @IsString()
    @IsNotEmpty()
    readonly title!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(500)
    readonly content!: string;

    @IsArray()
    @ValidateNested({each: true})
    @Type(() => categoryDto)
    @IsOptional()
    readonly categories?: categoryDto[];
    
}