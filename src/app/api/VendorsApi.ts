import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_API_URL } from '../../constants/api';

interface Contact {
  name: string;
  email: string;
  phone: string;
}

interface Address {
  city: string;
  state: string;
  country: string;
}

export interface Vendor {
  id: number;
  companyName: string;
  vendorType: string;
  primaryContact?: Contact;
  billingAddress?: Address; 
  status: string;
  paymentTerms: string;
  currency: string;
  creditLimit: number;
  website?: string; 
  totalPurchases: number;
  totalOutstanding: number;
  createdAt: string;
}

export const VendorsApi = createApi({
  reducerPath: 'VendorsApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  endpoints: (builder) => ({
    getVendors: builder.query<Vendor[], void>({
      query: () => 'vendor/1.0.0/vendor',
    }),
  }),
});

export const { useGetVendorsQuery } = VendorsApi;
