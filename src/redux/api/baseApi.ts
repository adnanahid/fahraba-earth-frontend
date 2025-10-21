/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/api/baseApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:7000",
  credentials: "include",    // send cookies automatically
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    // Try to refresh access token
    const refreshResult = await baseQuery("/api/auth/refresh", api, extraOptions);
    if (refreshResult.data) {
      // Retry original request
      result = await baseQuery(args, api,   extraOptions);
    } else {
      // Refresh failed, logout
      api.dispatch({ type: "auth/logout" });
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth"],
  endpoints: () => ({}), // inject endpoints later
});
