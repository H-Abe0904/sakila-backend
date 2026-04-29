import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany, UpdateDateColumn, Column } from 'typeorm';
import { Film, Rental } from './index';


@Entity('inventory')
export class Inventory {
  @PrimaryGeneratedColumn({ name: 'inventory_id' })
  id!: number;

  @ManyToOne(() => Film, (film) => film.inventories)
  @JoinColumn({ name: 'film_id' })
  film!: Film;

  @Column({ name: 'store_id' })
  storeId!: number;

  @UpdateDateColumn({ name: 'last_update' })
  lastUpdate!: Date;

  @OneToMany(() => Rental, (rental) => rental.inventory)
  rentals!: Rental[];
}