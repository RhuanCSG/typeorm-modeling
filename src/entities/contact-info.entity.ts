import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from 'typeorm';
import { Employee } from './employee.entity';

@Entity('contact_infos')
export class ContactInfo {
  @PrimaryColumn('uuid')
  employeeId: number;
  @OneToOne(() => Employee)
  @JoinColumn()
  employee: Employee;
  @Column({ type: 'varchar', length: 20 })
  phone: string;
  @Column({ type: 'varchar', length: 255 })
  email: string;
}
