import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5500/api'
  }),
  tagTypes: ['Expert', 'Booking'],
  endpoints: (builder) => ({
    getExperts: builder.query({
      query: ({ page = 1, limit = 8, search = '', category = '' }) => {
        const params = new URLSearchParams();
        params.set('page', String(page));
        params.set('limit', String(limit));
        if (search) params.set('search', search);
        if (category) params.set('category', category);
        return `/experts?${params.toString()}`;
      },
      providesTags: ['Expert']
    }),
    getExpertById: builder.query({
      query: (id) => `/experts/${id}`,
      providesTags: (result, error, id) => [{ type: 'Expert', id }]
    }),
    createBooking: builder.mutation({
      query: (payload) => ({
        url: '/bookings',
        method: 'POST',
        body: payload
      }),
      invalidatesTags: (result, error, payload) => [
        { type: 'Expert', id: payload.expertId },
        'Booking'
      ]
    }),
    getBookingsByEmail: builder.query({
      query: (email) => `/bookings?email=${encodeURIComponent(email)}`,
      providesTags: ['Booking']
    }),
    updateBookingStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/bookings/${id}/status`,
        method: 'PATCH',
        body: { status }
      }),
      invalidatesTags: ['Booking']
    })
  })
});

export const {
  useGetExpertsQuery,
  useGetExpertByIdQuery,
  useCreateBookingMutation,
  useGetBookingsByEmailQuery,
  useUpdateBookingStatusMutation
} = apiSlice;
