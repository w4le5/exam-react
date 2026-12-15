import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { User, UsersQueryArgs, UsersResponse } from './types';

export const PAGE_SIZE = 12;

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (build) => ({
    getUsers: build.query<UsersResponse, UsersQueryArgs>({
      query: ({ page }) => ({
        url: 'users',
        params: { limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE },
      }),
    }),
    getUser: build.query<User, number>({
      query: (id) => `users/${id}`,
    }),
  }),
});

export const { useGetUsersQuery, useGetUserQuery } = api;
