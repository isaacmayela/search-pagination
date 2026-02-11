import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { fetchItems, type Item, type PaginatedResponse } from './fakeApi';

interface GetItemsArgs {
  search?: string;
  cursor?: string | null;
}

export const itemsApi = createApi({
  reducerPath: 'itemsApi',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getItems: builder.query<PaginatedResponse, GetItemsArgs>({
      queryFn: async ({ search = '', cursor = null }) => {
        try {
          const data = await fetchItems(search, cursor);
          return { data };
        } catch (error) {
          return { error: { message: 'Failed to fetch items' } };
        }
      },
    }),
  }),
});

export const { useGetItemsQuery } = itemsApi;
export type { Item, PaginatedResponse };
