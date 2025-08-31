import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNumber, Min } from 'class-validator';
import { Messages } from 'src/common/messages';

export class CreateEmployeeDto {
    @ApiProperty()
    @IsString({ message: Messages.NAME_VALID })
    name: string;

    @ApiProperty()
    @IsEmail({}, { message: Messages.EMAIL_VALID })
    email: string;

    @ApiProperty()
    @IsString({ message: Messages.POSITION_VALID })
    position: string;

    @ApiProperty()
    @IsNumber({}, { message: Messages.SALARY_VALID })
    @Min(0)
    salary: number;
}