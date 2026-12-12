import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm'

@Entity('products')
export class Product{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 100})
    name: string;

    @Column({length: 100})
    category: string;

    @Column({
        type: 'decimal',
        precision: 10,
        scale: 2,
        transformer: {
            to: (v: number) => v,
            from: (v: string) => v
        }
    })
    price: number;

    @Column({ default: 0 })
    stock: number;

    @Column({ type: 'varchar', length: 50, nullable: true })
    brand: string | null;

    @Column({ type: 'date' })
    created_at: string
}