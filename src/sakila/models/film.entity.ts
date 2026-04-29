import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, ManyToMany, JoinTable, OneToMany } from 'typeorm';
import { Actor, Inventory } from './index';

@Entity('film')
export class Film {
  @PrimaryGeneratedColumn({ name: 'film_id' })
  id!: number;

  @Column()
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ name: 'release_year', type: 'year', nullable: true })
  releaseYear!: number;

  @Column({ name: 'rental_duration', type: 'tinyint', default: 3 })
  rentalDuration!: number;

  @Column({ name: 'rental_rate', type: 'decimal', precision: 4, scale: 2, default: 4.99 })
  rentalRate!: number;

  @Column({ type: 'enum', enum: ['G', 'PG', 'PG-13', 'R', 'NC-17'], nullable: true })
  rating!: string;

  @UpdateDateColumn({ name: 'last_update' })
  lastUpdate!: Date;

  @ManyToMany(() => Actor, (actor) => actor.films)
  @JoinTable({
    name: 'film_actor',
    joinColumn: { name: 'film_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'actor_id', referencedColumnName: 'id' }
  })
  actors!: Actor[];

  @OneToMany(() => Inventory, (inventory) => inventory.film)
  inventories!: Inventory[];
}