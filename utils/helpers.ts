import { config } from "@/config";
import { AxiosError } from "axios";
import CryptoJS from "crypto-js";
import { format } from "date-fns";
import { toast } from "sonner";

export const hashedValue: string = config?.HASH_KEY || "";

export const toastMessage = (status: "error" | "success", message: string) => {
  toast[status](message);
};

export const encrypt = (value: string, hash: string) => {
  const encrypted = CryptoJS?.AES?.encrypt(value, hash).toString();
  return encrypted;
};

export const decrypt = (value: string, hash: string) => {
  try {
    const decrypted = CryptoJS?.AES?.decrypt(value, hash);
    const encodeValue = decrypted?.toString(CryptoJS.enc.Utf8);
    return encodeValue;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    return "";
  }
};

export const extractError = (error: unknown) => {
  if (error instanceof AxiosError) {
    const message = error.response?.data?.message ?? error?.message;

    if (message) {
      return message;
    }
  } else if (error instanceof Error) {
    return error?.message;
  }
};

export const handleNoAlphabetInput = (e: any) => {
  e.target.value = e.target.value.replace(/[^0-9]/g, "");
};

export const formatDate = (date: string) => {
  if (!date) return "N/A";
  return format(new Date(date), "dd MMM yyyy | p");
};

export const handleScrollToTop = (div: any) => {
  if (div.current) {
    div.current.scrollTo({ top: 0, behavior: "smooth" });
  }
};
