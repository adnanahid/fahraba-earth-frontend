// src/redux/slices/authSlice.ts
import { createAction, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Example user type
interface User {
  id: string;
  email: string;
}

// // Example initial state
// const initialState = {
//   user: null as User | null,
// };

// // Example setUser action

interface AuthState {
  user: { id: string; email: string } | null;
}

const initialState: AuthState = {
  user: null as User | null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ id: string; email: string }>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const setUser = createAction<User | null>("auth/setUser");
export const { logout } = authSlice.actions;
export default authSlice.reducer;
