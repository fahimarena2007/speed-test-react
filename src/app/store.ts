import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { usersApi } from './api/usersApi';
import { customersApi } from './api/customersApi';
import { VendorsApi } from './api/VendorsApi';
import { RolesApi } from './api/RolesApi';

export const store = configureStore({
  reducer: {
    [usersApi.reducerPath]: usersApi.reducer,
    [customersApi.reducerPath]: customersApi.reducer,
    [VendorsApi.reducerPath]: VendorsApi.reducer,
    [RolesApi.reducerPath]: RolesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      usersApi.middleware, 
      customersApi.middleware, 
      VendorsApi.middleware,
      RolesApi.middleware
    ),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
