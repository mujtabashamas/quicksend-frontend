import axios from "axios";
import { store } from "../store";
import { refreshToken } from "../features";
import { jwtDecode } from "jwt-decode";

// baseURL: "https://example.herokuapp.com/api",

export const axiosPublic = axios.create({
  // baseURL: "https://example.herokuapp.com/api",
  baseURL: "http://localhost:5000/api",
});
export const axiosPrivate = axios.create({
  // baseURL: "https://example.herokuapp.com/api",
  baseURL: "http://localhost:5000/api",
});

axiosPrivate.interceptors.request.use(
  async (config) => {
    const user = store?.getState()?.userData?.user;

    let currentDate = new Date();
    if (user?.accessToken) {
      config.headers["authorization"] = `Bearer ${store?.getState()?.userData?.user?.accessToken}`;

      // const decodedToken = jwtDecode(user?.accessToken);
      // if (decodedToken.exp * 1000 < currentDate.getTime()) {
      //   await store.dispatch(refreshToken());
      //   if (config?.headers) {
      //     config.headers["authorization"] = `Bearer ${store?.getState()?.userData?.user?.accessToken}`;
      //   }
      // }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
