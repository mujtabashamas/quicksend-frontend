import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosPublic, axiosPrivate } from "../utils";

const modulePrefix = "auth";

const initialState = {
  user: JSON.parse(localStorage?.getItem("user")) || null,
  email: "",
  password: "",
  success: false,
  error: false,
};

export const register = createAsyncThunk(
  `${modulePrefix}/register`,
  async (_, { getState }) => {
    const state = getState();

    const res = await axiosPublic.post(`${modulePrefix}/register`, {
      email: state.userData.email,
      password: state.userData.password,
    });

    return res.data;
  }
);

export const login = createAsyncThunk(
  `${modulePrefix}/login`,
  async (_, { getState }) => {
    const state = getState();

    const res = await axiosPublic.post(`${modulePrefix}/login`, {
      email: state.userData.email,
      password: state.userData.password,
    });

    return res.data;
  }
);

export const logout = createAsyncThunk(
  `${modulePrefix}/logout`,
  async (_, { getState }) => {
    const state = getState();

    const res = await axiosPrivate.post(
      `logout`,
      {
        token: state.userData?.user?.refreshToken,
      },
      {
        headers: {
          authorization: `Bearer ${state.userData?.user?.accessToken}`,
        },
      }
    );

    return res.data;
  }
);

export const refreshToken = createAsyncThunk(
  `${modulePrefix}/refresh-token`,
  async (_, { getState }) => {
    const state = getState();

    const res = await axiosPublic.post(`${modulePrefix}/refresh-token`, {
      token: state.userData.user?.refreshToken,
    });

    const newUser = {
      ...state.userData.user,
      accessToken: res.data.accessToken,
      refreshToken: res.data.refreshToken,
    };

    return newUser;
  }
);

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUserEmail(state, action) {
      state.email = action.payload;
    },
    updatePassword(state, action) {
      state.password = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(
        register.fulfilled,
        (state, action) => {
          localStorage.setItem("user", JSON.stringify(action.payload));
          state.user = action.payload;
        }
      ).addCase(
        login.fulfilled,
        (state, action) => {
          localStorage.setItem("user", JSON.stringify(action.payload));
          state.user = action.payload;
        }
      )
      .addCase(logout.fulfilled, (state) => {
        localStorage.removeItem("user");
        state.user = null;
        state.username = "";
        state.password = "";
        state.success = false;
        state.error = false;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        localStorage.setItem("user", JSON.stringify(action.payload));
        state.user = action.payload;
      });
  },
});

export const { updateUserEmail, updatePassword } = userSlice.actions;
