import { getData } from "@/services";

export const getStatusFn = () => {
  return getData("/sector");
};
