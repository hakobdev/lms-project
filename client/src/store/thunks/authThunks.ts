import { createAsyncThunk } from "@reduxjs/toolkit";

type signUpInputData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
type signInInputData = {
  email: string;
  password: string;
};

const authThunk = {
  //SIGN IN THUNK FUNCTION
  signIn: createAsyncThunk(
    "auth/signIn",
    async (userData: signInInputData, thunkAPI) => {
      try {
        const res = await fetch("http://localhost:3001/api/auth/sign-in", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        });

        const data = await res.json();

        if (!res.ok) {
          return thunkAPI.rejectWithValue(data.message);
        }

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue("Server error!");
      }
    }
  ),

  //SIGN UP THUNK FUNCTION
  signUp: createAsyncThunk(
    "auth/signUp",
    async (userData: signUpInputData, thunkAPI) => {
      try {
        const res = await fetch("http://localhost:3001/api/auth/sign-up", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        });

        const data = await res.json();

        if (!res.ok) return thunkAPI.rejectWithValue(data.message);

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue("Server error!");
      }
    }
  ),
};

export default authThunk;
