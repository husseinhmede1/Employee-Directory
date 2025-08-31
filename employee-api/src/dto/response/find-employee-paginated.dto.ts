import { ApiProperty } from '@nestjs/swagger';
import { Employee } from '@prisma/client';
import { EmployeeResponseDto } from './create-employee.dto';

class PaginationResponseDto {
    @ApiProperty()
    total: number;

    @ApiProperty()
    page: number;

    @ApiProperty()
    limit: number;

    @ApiProperty()
    totalPages: number;
}

export class EmployeePaginatedResponseDto {
    @ApiProperty()
    message: string;

    @ApiProperty({ type: [EmployeeResponseDto] })
    data: EmployeeResponseDto[];

    @ApiProperty({ type: PaginationResponseDto })
    paginationResponseDto: PaginationResponseDto;
}