import { createSlice } from "@reduxjs/toolkit";
import type { AuthType } from "../type/auth-type";
import authThunk from "../thunks/authThunks";

const initialState: AuthType = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    logOut: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      ////////////////////////SING IN////////////////////////
      .addCase(authThunk.signIn.pending, (state) => {
        state.loading = true;
      })
      .addCase(authThunk.signIn.fulfilled, (state, action: any) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(authThunk.signIn.rejected, (state, action: any) => {
        state.error = action.payload;
      })

      ////////////////////////SIGN UP////////////////////////
      .addCase(authThunk.signUp.pending, (state) => {
        state.loading = true;
      })
      .addCase(authThunk.signUp.fulfilled, (state, action: any) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(authThunk.signUp.rejected, (state, action: any) => {
        state.error = action.payload;
      });
  },
});

export const { logOut } = authSlice.actions;
export default authSlice.reducer;
