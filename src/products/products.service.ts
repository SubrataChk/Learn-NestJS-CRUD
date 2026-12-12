import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity.js';
import { Repository } from 'typeorm';
import { QueryProductDto } from './dto/query-product.dto.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)  private readonly repo: Repository<Product>
    ){}

    create(dto: CreateProductDto){
        const product = this.repo.create(dto)
        return this.repo.save(product)

    }

    async findAll(query: QueryProductDto){
        const {page, limit, category, search, sortBy, order} = query;
        const qb = this.repo.createQueryBuilder('p');

        qb.orderBy(`p.${sortBy}`, order).addOrderBy('p.id', 'ASC').skip((page - 1) * limit).take(limit)

        const [data, total] = await qb.getManyAndCount();
        const totalPage = Math.ceil(total/limit);
        return {
            status: true,
            data,
            meta: {
                total, 
                page,
                limit,
                totalPage,
                hasNext: page < totalPage,
                hasPrev: page > 1,
            }
        }
    }


    async findOne(id: number){
        const product = await this.repo.findOneBy({id});
        if(!product) throw new NotFoundException(`Product #${id} not find`);
        return product;
    }

    async update(id: number, dto: UpdateProductDto){
        const product = await this.findOne(id);
        Object.assign(product, dto)
        return this.repo.save(product);
    }

    async remove(id: number){
        const product = await this.findOne(id);
        await this.repo.remove(product);
        return {
            message: `Product #${id} deleted`
        }
    }
}
