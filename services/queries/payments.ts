import { Fee } from "@/types/fees";
import { getData, postData } from "..";
import { BareResponse, ChangeFeeType, paymentInit } from "@/types";

export const getFeesFn = ({ type }: { type: string }) => {
  const params = { type };
  return getData<Fee>("/payment/fees", params);
};

export const changeFeeFn = (payload: ChangeFeeType) => {
  return postData<BareResponse>("/payment/fees", payload);
};

export const initiatePayment = (payload: paymentInit) => {
  return postData("/payment/initiate", payload);
};
