import axios from "axios";
import { BACKEND_URL } from "../config";
import { api } from "./api";

export type LoginForm = {
  email: string;
  password: string;
  remember?: boolean;
};

export type RegisterForm = {
  name: string;
  email: string;
  phone: string;
  password: string;
  password_confirmation: string;
  terms: boolean;
};

let csrfPromise: Promise<void> | null = null;

async function getCsrfCookie(): Promise<void> {
  if (csrfPromise) return csrfPromise;

  csrfPromise = axios
    .get(`${BACKEND_URL}/sanctum/csrf-cookie`, {
      withCredentials: true,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
      xsrfCookieName: "XSRF-TOKEN",
      xsrfHeaderName: "X-XSRF-TOKEN",
    })
    .then(() => {
      csrfPromise = null;
    })
    .catch(() => {
      csrfPromise = null;
    });

  return csrfPromise;
}

export const authService = {
  getCsrfCookie,
  async login(credentials: LoginForm) {
    await getCsrfCookie();
    return api.post("/login", credentials, { withCredentials: true });
  },
  async register(data: RegisterForm) {
    await getCsrfCookie();
    return api.post("/register", data, { withCredentials: true });
  },
  async logout() {
    return api.post("/logout", undefined, { withCredentials: true });
  },
};

