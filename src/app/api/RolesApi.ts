import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_API_URL } from '../../constants/api';

// export interface RolePermissions {
//   dashboard?: string[];
//   sales?: string[];
//   purchases?: string[];
//   banking?: string[];
//   inventory?: string[];
//   payroll?: string[];
//   projects?: string[];
//   users?: string[];
//   reports?: string[];
//   settings?: string[];
//   audit?: string[];
// }

// export interface Role {
//   id: number;
//   roleId: string;
//   name: string;
//   description: string;
//   type: string;
//   isDefault: boolean;
//   isActive: boolean;
//   permissions: RolePermissions;
//   userCount: number;
//   activeUsers: number;
//   createdAt: string;
//   updatedAt: string;
//   createdBy: string;
//   updatedBy: string;
// }

export const RolesApi = createApi({
  reducerPath: 'RolesApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  endpoints: (builder) => ({
    getRoles: builder.query<any[], void>({
      query: () => 'Roles/1.0.0/roles',
    }),
  }),
});

export const { useGetRolesQuery } = RolesApi;


