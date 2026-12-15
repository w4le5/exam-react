import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  AddUserResponse,
  AuthUser,
  LoginRequest,
  LoginResponse,
  NewUser,
  User,
  UsersQueryArgs,
  UsersResponse,
} from './types';

export const PAGE_SIZE = 12;

interface StateWithAuth {
  auth: { token: string | null };
}

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com/',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as StateWithAuth).auth.token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['Me'],
  endpoints: (build) => ({
    getUsers: build.query<UsersResponse, UsersQueryArgs>({
      query: ({ page, q, sortBy, order }) => {
        const params: Record<string, string | number> = {
          limit: PAGE_SIZE,
          skip: (page - 1) * PAGE_SIZE,
        };
        if (sortBy && order) {
          params.sortBy = sortBy;
          params.order = order;
        }
        if (q) {
          params.q = q;
          return { url: 'users/search', params };
        }
        return { url: 'users', params };
      },
    }),
    getUser: build.query<User, number>({
      query: (id) => `users/${id}`,
    }),
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: 'auth/login',
        method: 'POST',
        body: { ...body, expiresInMins: 60 * 24 },
      }),
      invalidatesTags: ['Me'],
    }),
    getMe: build.query<AuthUser, void>({
      query: () => 'auth/me',
      providesTags: ['Me'],
    }),
    addUser: build.mutation<AddUserResponse, NewUser>({
      query: (body) => ({ url: 'users/add', method: 'POST', body }),
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useLoginMutation,
  useGetMeQuery,
  useAddUserMutation,
} = api;
