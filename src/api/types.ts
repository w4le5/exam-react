export interface Address {
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Company {
  department: string;
  name: string;
  title: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  phone: string;
  image: string;
  university: string;
  address: Address;
  company: Company;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export type SortField = 'lastName' | 'age';
export type SortOrder = 'asc' | 'desc';

export interface UsersQueryArgs {
  page: number;
  q: string;
  sortBy?: SortField;
  order?: SortOrder;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  image: string;
}

export interface NewUser {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  company: { department: string };
}

/** Ответ /users/add: сервер возвращает присланные поля + id */
export type AddUserResponse = NewUser & { id: number };
