import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_API_URL } from '../../constants/api';


export const RolesApi = createApi({
  reducerPath: 'RolesApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  endpoints: (builder) => ({
    getRoles: builder.query({
      query: () => 'Roles/1.0.0/roles',
    }),
  }),
});

export const { useGetRolesQuery } = RolesApi;


