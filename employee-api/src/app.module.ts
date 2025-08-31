import { Module } from '@nestjs/common';
import { EmployeeModule } from './employee/employee.module';
import { PrismaModule } from './prisma/prisma.module';
import { SeedModule } from './seed/seed.module';
import { SeedCommand } from './seed/seed.command';

@Module({
  imports: [PrismaModule, EmployeeModule, SeedModule],
  providers: [SeedCommand],
})
export class AppModule { }