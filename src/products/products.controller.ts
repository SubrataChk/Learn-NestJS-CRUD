import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { QueryProductDto } from './dto/query-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Controller('products')
export class ProductsController {
    constructor(
        private readonly service: ProductsService
    ){}

    @Post()
    create(@Body() dto: CreateProductDto){
        return this.service.create(dto)
    }

    @Get()
    findAll(@Query() query: QueryProductDto){
        return this.service.findAll(query)
    }



    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number){
        return this.service.findOne(id)
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto){
        return this.service.update(id, dto)
    }


    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number){
        return this.service.remove(id)
    }




}
