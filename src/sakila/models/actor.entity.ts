import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, ManyToMany } from 'typeorm';
import { Film } from './index';

@Entity('actor')
export class Actor {
  @PrimaryGeneratedColumn({ name: 'actor_id' })
  id!: number;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @UpdateDateColumn({ name: 'last_update' })
  lastUpdate!: Date;

  @ManyToMany(() => Film, (film) => film.actors)
  films!: Film[];
}