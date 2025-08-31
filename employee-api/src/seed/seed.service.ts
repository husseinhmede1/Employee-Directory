import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';
import { Messages } from 'src/common/messages';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly prisma: PrismaService) {}

  async seedEmployees(count = 20) {
    this.logger.log(`Seeding ${count} employees from randomuser.me...`);

    try {
      const { data } = await axios.get(`https://randomuser.me/api/?results=${count}&nat=us`);

      const employees = data.results.map((user: any) => ({
        name: `${user.name.first} ${user.name.last}`,
        email: user.email,
        position: ['Junior', 'Mid', 'Senior'][Math.floor(Math.random() * 3)],
        salary: Math.floor(Math.random() * 5000) + 2000,
      }));

      for (const emp of employees) {
        await this.prisma.employee.create({ data: emp });
      }

      this.logger.log(Messages.SEED_SECCESS);
    } catch (error) {
      this.logger.error(Messages.SEED_FAILED, error);
    }
  }
}