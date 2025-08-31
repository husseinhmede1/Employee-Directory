import { Employee, PaginationResponseDto } from "@/types/employee";
import employeeApi from "./axios";

export type PaginatedEmployees = {
  message: string;
  data: Employee[];
  paginationResponseDto: PaginationResponseDto;
};

export const fetchEmployees = async (
  search = "",
  page = 1,
  limit = 5
): Promise<PaginatedEmployees> => {
  const res = await employeeApi.post<PaginatedEmployees>("/search", { search, page, limit });
  return res.data;
};

export const createEmployee = async (data: Partial<Employee>): Promise<Employee> => {
  const res = await employeeApi.post<Employee>("/", data);
  return res.data;
};

export const updateEmployee = async (id: number, data: Partial<Employee>): Promise<Employee> => {
  const res = await employeeApi.put<Employee>(`/${id}`, data);
  return res.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await employeeApi.delete(`/${id}`);
};