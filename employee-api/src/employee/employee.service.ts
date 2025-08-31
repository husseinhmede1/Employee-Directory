import { Injectable, NotFoundException, BadRequestException, HttpStatus, HttpException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmployeeDto } from '../dto/request/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/request/update-employee.dto';
import { EmployeeResponseDto } from '../dto/response/create-employee.dto';
import { BaseResponse } from '../dto/response/base-response.dto';
import { Messages } from 'src/common/messages';
import { PrismaErrorCodes } from 'src/common/constant';
import { FindEmployeeDto } from 'src/dto/request/find-employee-paginated.dto';
import { EmployeePaginatedResponseDto } from 'src/dto/response/find-employee-paginated.dto';

@Injectable()
export class EmployeeService {
  constructor(private readonly prisma: PrismaService) { }

  async create(
    data: CreateEmployeeDto,
  ): Promise<BaseResponse<EmployeeResponseDto>> {
    // Check if an employee with this email already exists
    const existingEmployee = await this.prisma.employee.findUnique({
      where: { email: data.email },
    });

    if (existingEmployee) {
      throw new BadRequestException(Messages.EMAIL_EXISTS);
    }

    try {
      const employee = await this.prisma.employee.create({
        data: data as Prisma.EmployeeCreateInput,
      });

      const employeeResponse: EmployeeResponseDto = {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        position: employee.position,
        salary: employee.salary,
        createdAt: employee.createdAt,
        updatedAt: employee.updatedAt,
      };

      return {
        message: Messages.CREATED_SUCCESS,
        data: employeeResponse,
      };
    } catch (error: any) {
      // Handle unique constraint errors in case of race condition
      if (error.code === 'P2002') {
        throw new BadRequestException(Messages.EMAIL_EXISTS);
      }
      throw error;
    }
  }

  async findAll(): Promise<BaseResponse<EmployeeResponseDto[]>> {
    const employees = await this.prisma.employee.findMany();

    if (employees.length === 0) {
      throw new NotFoundException(Messages.NOT_FOUND);
    }

    return {
      message: Messages.RETRIEVED_SUCCESS,
      data: employees,
    };
  }

  async findOne(id: number): Promise<BaseResponse<EmployeeResponseDto>> {
    const employee = await this.prisma.employee.findUnique({ where: { id } });

    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }

    return {
      message: Messages.RETRIEVED_SUCCESS,
      data: employee,
    };
  }

  async findAllPaginated(findDto: FindEmployeeDto): Promise<EmployeePaginatedResponseDto> {
    const { search, page = 1, limit = 10 } = findDto;
    const where: Prisma.EmployeeWhereInput = {};

    if (page < 1 || limit < 1) {
      throw new HttpException(
        Messages.PAGE_LIMIT_POSITIVE,
        HttpStatus.BAD_REQUEST,
      );
    }

    if (search?.trim()) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
      ];
    }

    try {
      const total = await this.prisma.employee.count({ where });

      const employees = await this.prisma.employee.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'asc' },
      });

      return {
        message: Messages.RETRIEVED_SUCCESS,
        data: employees,
        paginationResponseDto: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw new HttpException(
        Messages.RETRIEVED_FAILED,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(
    id: number,
    data: UpdateEmployeeDto,
  ): Promise<BaseResponse<EmployeeResponseDto>> {
    // Check if employee exists
    const existingEmployee = await this.prisma.employee.findUnique({ where: { id } });
    if (!existingEmployee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }

    // If updating email, check if another employee already has it
    if (data.email && data.email !== existingEmployee.email) {
      const emailTaken = await this.prisma.employee.findUnique({ where: { email: data.email } });
      if (emailTaken) {
        throw new BadRequestException(Messages.EMAIL_EXISTS);
      }
    }

    const prismaData: Prisma.EmployeeUpdateInput = {
      ...(data.name && { name: { set: data.name } }),
      ...(data.email && { email: { set: data.email } }),
      ...(data.position && { position: { set: data.position } }),
      ...(data.salary !== undefined && { salary: { set: data.salary } }),
    };

    try {
      const updatedEmployee = await this.prisma.employee.update({
        where: { id },
        data: prismaData,
      });

      const employeeResponse: EmployeeResponseDto = {
        id: updatedEmployee.id,
        name: updatedEmployee.name,
        email: updatedEmployee.email,
        position: updatedEmployee.position,
        salary: updatedEmployee.salary,
        createdAt: updatedEmployee.createdAt,
        updatedAt: updatedEmployee.updatedAt,
      };

      return {
        message: Messages.UPDATED_SUCCESS,
        data: employeeResponse,
      };
    } catch (error: any) {
      // Handle unique constraint errors from Prisma
      if (error.code === 'P2002') {
        throw new BadRequestException(Messages.EMAIL_EXISTS);
      }
      throw error;
    }
  }

  async remove(id: number): Promise<BaseResponse<EmployeeResponseDto>> {
    try {
      const employee = await this.prisma.employee.delete({ where: { id } });
      return {
        message: Messages.DELETED_SUCCESS,
        data: employee,
      };
    } catch (error: any) {
      if (error.code === PrismaErrorCodes.RECORD_NOT_FOUND) {
        throw new NotFoundException(`Employee with ID ${id} not found`);
      }
      throw error; // re-throw other errors
    }
  }
}