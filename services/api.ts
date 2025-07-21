import axios from "axios";
import { toast } from "sonner";

import { decrypt } from "@/utils";
import { config } from "@/config";

export const baseApi = axios.create({
  baseURL: config?.SERVER_URL,

  headers: {
    "ngrok-skip-browser-warning": "any",
    "Content-Type": "application/json",
  },
});

export const authenticatedApi = () => {
  const token = decrypt(localStorage.getItem("TOKEN") ?? "") ?? null;
  const instance = axios.create({
    baseURL: config.SERVER_URL,
    headers: {
      "ngrok-skip-browser-warning": "any",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  instance.interceptors.response.use(
    (res) => {
      return res;
    },
    async (err) => {
      if (err?.response?.status === 401) {
        if (typeof window !== "undefined") {
          toast.error("You are not authenticated, please login");
          localStorage.clear();
          window.location.replace("/login");
          return;
        }
      }

      return Promise.reject(err);
    }
  );

  return instance;
};
