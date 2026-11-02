export interface User {
  id: string;
  fullname: string;
  birthdate: string;
  address: string;
  phoneNumber: string;
  email: string;
  role: string;
}

export interface UserSearchParams {
  name?: string;
  username?: string;
  email?: string;
  role?: string;
  createdAt?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  direction?: string;
}

export interface RawPaginatedResponse {
  data: User[];
  page: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  [key: string]: unknown;
}

export interface PaginatedUsers {
  data: User[];
  paging: {
    currentPage: number;
    totalPage: number;
    size: number;
    totalElements: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}
