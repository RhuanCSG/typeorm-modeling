import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { ContactInfo } from './entities/contact-info.entity';
import { Employee } from './entities/employee.entity';
import { Meeting } from './entities/meeting.entity';
import { Task } from './entities/task.entity';

@Injectable()
export class AppService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async seed() {
    await this.dataSource.transaction(async (db) => {
      const ceo = db.create(Employee, {
        name: 'CEO',
      });
      await db.save(ceo);

      const contactInfo = db.create(ContactInfo, {
        employee: ceo,
        phone: '55619999999909',
        email: 'ceo@email.com.br',
      });
      await db.save(contactInfo);

      const manager = db.create(Employee, {
        name: 'Manager',
        manager: ceo,
      });
      await db.save(manager);

      const task1 = db.create(Task, {
        name: 'Contratar pessoas',
        assignedTo: manager,
      });
      const task2 = db.create(Task, {
        name: 'Apresentar novos colaboradoes',
        assignedTo: manager,
      });
      await db.save([task1, task2]);

      const meeting = db.create(Meeting, {
        meetingUrl: 'https://meet.google.com/xyz-xyz-xyz',
        participants: [ceo, manager],
      });
      await db.save(meeting);
    });
  }
}
