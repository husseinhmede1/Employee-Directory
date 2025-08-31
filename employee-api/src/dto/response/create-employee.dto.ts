export class EmployeeResponseDto {
  id: number;
  name: string;
  email: string;
  position: string;
  salary: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}