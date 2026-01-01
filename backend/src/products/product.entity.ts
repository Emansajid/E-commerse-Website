import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  category: string;

  @Column('float')
  price: number;

  @Column('float')
  originalPrice: number;

  @Column('float')
  rating: number;

  @Column()
  reviews: number;

  @Column()
  image: string;

  @Column({ default: true })
  inStock: boolean;

  @Column({ nullable: true })
  badge?: string;

  @Column('float')
  discount: number;

  @Column({ nullable: true })
  description?: string;
  

  @CreateDateColumn()
  createdAt: Date;  // <-- REQUIRED
}
