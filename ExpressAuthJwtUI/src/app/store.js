import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { Userauthapi } from "../services/Userauthapi";
import UserReducer from "../features/Slice";
import AuthReducer from "../features/Authslice";

export const store = configureStore({
  reducer: {
    [Userauthapi.reducerPath]: Userauthapi.reducer,
    user: UserReducer,
    auth: AuthReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(Userauthapi.middleware),
});

setupListeners(store.dispatch);
