export type Employee = {
  id: number;
  name: string;
  email: string;
  position: string;
  salary: number;
};

export type PaginationResponseDto = {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
};