import {Type} from 'class-transformer'
import {IsIn, IsInt, IsOptional, IsString, Max, Min} from 'class-validator'



export class QueryProductDto{
    @IsOptional() @Type(() => Number) @IsInt() @Min(1) 
    page: number = 1;

    @IsOptional() @Type(()=> Number) @IsInt() @Min(1) @Max(100)
    limit: number = 10;

    @IsOptional() @IsString()
    category?:string;

    @IsOptional() @IsString()
    search?: string; // name er moddhe khuje

    @IsOptional() @IsIn(['id', 'name', 'price', 'stock', 'created_at'])
    sortBy: string = 'id';

    @IsOptional() @IsIn(['ASC', 'DESC'])
    order: 'ASC' | 'DESC' = 'ASC';

}