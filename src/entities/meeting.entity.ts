import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Employee } from './employee.entity';

@Entity('meetings')
export class Meeting {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ type: 'varchar', length: 255 })
  meetingUrl: string;
  @ManyToMany(() => Employee, { onDelete: 'NO ACTION' })
  @JoinTable()
  participants: Employee[];
}
