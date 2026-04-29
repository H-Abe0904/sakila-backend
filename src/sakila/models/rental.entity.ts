import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Inventory } from './index';

@Entity('rental')
export class Rental {
  @PrimaryGeneratedColumn({ name: 'rental_id' })
  id!: number;

  @Column({ name: 'rental_date' })
  rentalDate!: Date;

  @Column({ name: 'return_date', nullable: true })
  returnDate!: Date;

  @ManyToOne(() => Inventory, (inventory) => inventory.rentals)
  @JoinColumn({ name: 'inventory_id' })
  inventory!: Inventory;

  @Column({ name: 'customer_id' })
  customerId!: number;

  @Column({ name: 'staff_id' })
  staffId!: number;

  @UpdateDateColumn({ name: 'last_update' })
  lastUpdate!: Date;
}