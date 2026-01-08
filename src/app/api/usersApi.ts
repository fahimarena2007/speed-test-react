import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_API_URL } from '../../constants/api';

interface Permissions {
  projects?: string[];
  timesheets?: string[];
  sales?: string[];
  purchases?: string[];
  inventory?: string[];
  banking?: string[];
  payroll?: string[];
  reports?: string[];
  settings?: string[];
  users?: string[];
  accounting?: string[];
  audit?: string[];
  help?: string[];
  invoices?: string[];
}

export interface User {
  id: number;
  userId: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  phoneNumber: string | null;

  status: string;
  userType: string;
  department: string | null;
  position: string | null;

  roleId: string;
  roleName: string;
  permissions: Permissions;

  profilePicture: string | null;
  bio: string | null;

  employeeId: string | null;
  hireDate: string | null;
  manager: string | null;
  salary: number | null;

  lastLogin: string | null;
  passwordLastChanged: string | null;
  passwordExpiry: string | null;
  failedLoginAttempts: number;
  accountLocked: boolean;
  lockedUntil: string | null;
  twoFactorEnabled: boolean;
  twoFactorMethod: string;

  timezone: string;
  dateFormat: string;
  timeFormat: string;
  language: string;
  theme: string;

  emailNotifications: boolean;
  smsNotifications: boolean;

  apiKeyEnabled: boolean;
  apiKey: string | null;
  apiPermissions: string[];

  loginCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => 'UserList/1.0.0/users',
    }),
  }),
});

export const { useGetUsersQuery } = usersApi;
