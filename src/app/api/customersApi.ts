import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_API_URL } from '../../constants/api';

interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Customer {
  id: number;
  companyName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: string;
  currency: string;
  paymentTerms: string;
  totalSales: number;
  outstandingBalance: number;
  billingAddress: Address;
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

export const customersApi = createApi({
  reducerPath: 'customersApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  endpoints: (builder) => ({
    getCustomers: builder.query<Customer[], void>({
      query: () => 'customerList/1.0.0/customer',
    }),
  }),
});

export const { useGetCustomersQuery } = customersApi;
