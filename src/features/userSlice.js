import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosPublic, axiosPrivate } from "../utils";
import { toast } from 'react-toastify';

const modulePrefix = "auth";

const initialState = {
  user: JSON.parse(localStorage?.getItem("user")) || null,
  email: "",
  password: "",
  confirmPassword: "",
  resetCode: "",
  isAuthenticated: false,
  loading: false,
  success: false,
  error: false,
};

export const register = createAsyncThunk(
  `${modulePrefix}/register`,
  async (_, { getState }) => {
    try {
      const state = getState();

      const res = await axiosPublic.post(`${modulePrefix}/register`, {
        email: state.userData.email,
        password: state.userData.password,
      });

      if (!res.data.result) {
        return rejectWithValue(res.data.message);
      }

      return res.data.result;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response.data.error);
    }
  }
);

export const login = createAsyncThunk(
  `${modulePrefix}/login`,
  async (_, { getState }) => {
    try {
      const state = getState();

      const res = await axiosPublic.post(`${modulePrefix}/login`, {
        email: state.userData.email,
        password: state.userData.password,
      });
      if (!res.data.result) {
        return rejectWithValue(res.data.message);
      }

      return res.data.result;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response.data.error);
    }
  }
);

export const checkToken = createAsyncThunk(
  `${modulePrefix}/check`,
  async (_, { getState }) => {
    try {
      const state = getState();
      const res = await axiosPrivate.get(`${modulePrefix}/check`);

      if (!res.data.result) {
        return rejectWithValue(res.data.message);
      }

      return res.data.result;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response.data.error);
    }
  }
);

export const refreshToken = createAsyncThunk(
  `${modulePrefix}/refresh-token`,
  async (_, { getState }) => {
    try {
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
      if (!res.data.result) {
        return rejectWithValue(res.data.message);
      }

      return res.data.result;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response.data.error);
    }
  }
);

export const forgetPassword = createAsyncThunk(
  `${modulePrefix}/forget-password`,
  async (_, { getState }) => {
    try {
      const state = getState();
      const res = await axiosPublic.post(`${modulePrefix}/forget-password`, {
        email: state.userData.email,
      });

      if (!res.data.result) {
        return rejectWithValue(res.data.message);
      }

      toast.success('Password reset link send to email.');

      return res.data.result;
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
      return rejectWithValue(error.response.data.error);
    }
  }
);

export const resetPassword = createAsyncThunk(
  `${modulePrefix}/reset-password`,
  async (_, { getState }) => {
    try {
      const state = getState();
      const res = await axiosPublic.post(`${modulePrefix}/reset-password`, {
        newPassword: state.userData.password,
        confirmNewPassword: state.userData.confirmPassword,
        resetCode: state.userData.resetCode,
      });

      if (!res.data.result) {
        return rejectWithValue(res.data.message);
      }

      toast.success('Password changed successfull.');
      return res.data.result;
    } catch (error) {
      console.error(error);
      toast.error(error.response.data.message);
      return rejectWithValue(error.response.data.error);
    }
  }
);

export const resendEmailVerification = createAsyncThunk(
  `${modulePrefix}/resend-verification`,
  async (_, { getState }) => {
    try {
      const state = getState();
      const res = await axiosPrivate.post(`${modulePrefix}/resend-verification`);

      if (!res.data.result) {
        return rejectWithValue(res.data.message);
      }

      toast.success('Email verification link send to email.');
      return res.data.result;
    } catch (error) {
      console.error(error);
      toast.error(error.response.data.message);
      return rejectWithValue(error.response.data.error);
    }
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
    updateConfirmPassword(state, action) {
      state.confirmPassword = action.payload;
    },
    updateResetCode(state, action) {
      state.resetCode = action.payload;
    },
    logoutUser(state, action) {
      localStorage.removeItem("user");
      state.user = null;
      state.username = "";
      state.password = "";
      state.isAuthenticated = false;
      state.success = false;
      state.error = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        localStorage.setItem("user", JSON.stringify(action.payload));
        state.user = action.payload;
        state.loading = false;
        state.isAuthenticated = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(login.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        localStorage.setItem("user", JSON.stringify(action.payload));
        state.user = action.payload;
        state.loading = false;
        state.isAuthenticated = true;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        localStorage.setItem("user", JSON.stringify(action.payload));
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(checkToken.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(checkToken.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = { ...state.user, ...action.payload };
      })
      .addCase(checkToken.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
      })
      .addCase(forgetPassword.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(forgetPassword.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(forgetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(resetPassword.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.password = "";
        state.confirmPassword = "";
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.password = "";
        state.confirmPassword = "";
      })
      .addCase(resendEmailVerification.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(resendEmailVerification.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(resendEmailVerification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { updateUserEmail, updatePassword, updateConfirmPassword, updateResetCode, logoutUser } = userSlice.actions;
