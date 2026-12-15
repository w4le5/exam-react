import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { User, UsersQueryArgs, UsersResponse } from './types';

export const PAGE_SIZE = 12;

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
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
  }),
});

export const { useGetUsersQuery, useGetUserQuery } = api;
