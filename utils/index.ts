export * from "./helpers";
export * from "./validators";

import CryptoJS from "crypto-js";
import { config } from "@/config";

export const encrypt = (text: string) => {
  return CryptoJS.AES?.encrypt(text, `${config.HASH_KEY}`).toString();
};

export const decrypt = (text: string) => {
  try {
    const decrypted = CryptoJS.AES.decrypt(text, `${config.HASH_KEY}`);
    const encodeValue = decrypted.toString(CryptoJS.enc.Utf8);
    return encodeValue;
  } catch (err) {
    localStorage.clear();
    window.location.replace("/login");
  }
};

export const formatNumber = (text: any): string => {
  const dotted = text?.toString()?.includes(".");

  if (dotted) {
    return Intl.NumberFormat("NGN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(text));
  }

  return Intl.NumberFormat("NGN").format(Number(text));
};
