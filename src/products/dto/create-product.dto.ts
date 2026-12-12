import {IsDateString, IsInt, isNotEmpty, IsNumber,   IsOptional, IsString, Min, MaxLength, IsNotEmpty} from 'class-validator'

export class CreateProductDto{
    @IsString() @IsNotEmpty() @MaxLength(100)
    name: string

    @IsString() @IsNotEmpty() @MaxLength(50)
    category: string;

    @IsNumber({ maxDecimalPlaces: 2 }) @Min(0)
    price: number;

    @IsInt() @Min(0)
    stock: number;

    @IsOptional() @IsString() @MaxLength(50)
    brand?: string;

    @IsDateString()
    created_at: string; // "2026-12-12"
}