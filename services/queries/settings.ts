import { BareResponse, ChangePassword } from "@/types";
import { postData } from "@/services";

export const changePasswordFn = (payload: ChangePassword) => {
  return postData<BareResponse>("/user/change-password", payload);
};
