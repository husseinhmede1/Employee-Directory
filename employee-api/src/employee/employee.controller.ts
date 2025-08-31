import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from '../dto/request/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/request/update-employee.dto';
import { BaseResponse } from '../dto/response/base-response.dto';
import { EmployeeResponseDto } from '../dto/response/create-employee.dto';
import { FindEmployeeDto } from 'src/dto/request/find-employee-paginated.dto';
import { EmployeePaginatedResponseDto } from 'src/dto/response/find-employee-paginated.dto';

@ApiTags('employees')
@Controller('employees')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) { }

  @Post()
  @ApiOperation({ summary: 'Create a new employee' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Employee successfully created', type: Object })
  @ApiBody({ type: CreateEmployeeDto })
  async create(@Body() data: CreateEmployeeDto): Promise<BaseResponse<EmployeeResponseDto>> {
    return await this.employeeService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Get all employees' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of employees', type: [Object] })
  async findAll(): Promise<BaseResponse<EmployeeResponseDto[]>> {
    return await this.employeeService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single employee by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: HttpStatus.OK, description: 'Single employee', type: Object })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<BaseResponse<EmployeeResponseDto>> {
    return await this.employeeService.findOne(id);
  }

  @Post('search')
  @ApiOperation({ summary: 'Get employees with filter, search, and pagination' })
  @ApiResponse({ status: 200, description: 'Employees paginated and retrieved', type: EmployeePaginatedResponseDto })
  async findAllPaginated(@Body() body: FindEmployeeDto): Promise<EmployeePaginatedResponseDto> {
    return await this.employeeService.findAllPaginated(body);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an employee' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateEmployeeDto })
  @ApiResponse({ status: HttpStatus.OK, description: 'Employee updated', type: Object })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateEmployeeDto,
  ): Promise<BaseResponse<EmployeeResponseDto>> {
    return await this.employeeService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an employee' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: HttpStatus.OK, description: 'Employee deleted', type: Object })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<BaseResponse<EmployeeResponseDto>> {
    return await this.employeeService.remove(id);
  }
}