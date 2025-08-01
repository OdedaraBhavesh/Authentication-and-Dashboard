import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const Userauthapi = createApi({
  reducerPath: "Userauthapi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://127.0.0.1:8000/api/user/" }),
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      // Mutations are used to send data updates to the server and apply the changes to the local cache. (Data write or modify)
      // When we aim to retrieve the data, we should use the builder.query function  ,  (Data only read)
      query: (user) => {
        return {
          url: "register",
          method: "POST",
          body: user,
          headers: {
            "Content-type": "application/json",
          },
        };
      },
    }),

    loginUser: builder.mutation({
      query: (user) => {
        return {
          url: "login",
          method: "POST",
          body: user,
          headers: {
            "Content-type": "application/json",
          },
        };
      },
    }),

    sendresetPasswordEmail: builder.mutation({
      query: (user) => {
        return {
          url: "send-reset-password-email",
          method: "POST",
          body: user,
          headers: {
            "Content-type": "application/json",
          },
        };
      },
    }),

    resetPassword: builder.mutation({
      query: ({ actulData, id, token }) => {
        return {
          url: `/reset-password/${id}/${token}`,
          method: "POST",
          body: actulData,
          headers: {
            "Content-type": "application/json",
          },
        };
      },
    }),

    loggedUser: builder.query({
      query: (token) => {
        return {
          url: `loggeduser`,
          method: "GET",
          headers: {
            authorization: `Bearer ${token}`,
          },
        };
      },
    }),

    changeUserPassword: builder.mutation({
      query: ({ actulData, token }) => {
        return {
          url: "changepassword",
          method: "POST",
          body: actulData,
          headers: {
            authorization: `Bearer ${token}`,
          },
        };
      },
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useSendresetPasswordEmailMutation,
  useResetPasswordMutation,
  useLoggedUserQuery,
  useChangeUserPasswordMutation,
} = Userauthapi;

// Mutation no use data modify karva mate
