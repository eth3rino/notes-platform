import { IsArray, IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength, ValidateNested } from "class-validator";
import { categoryDto } from "./notes-category.dto";
import { Type } from "class-transformer";


export class updateNoteDto {
    @IsString()
    @IsNotEmpty()
    @IsOptional()
    readonly title?: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    @MaxLength(500)
    readonly content?: string;

    @IsBoolean()
    @IsOptional()
    readonly archived?: boolean;

    @IsArray()
    @ValidateNested({each: true})
    @IsOptional()
    @Type(() => categoryDto)
    readonly categories?: categoryDto[];
}