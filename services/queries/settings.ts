import { BareResponse, ChangePassword } from "@/types";
import { patchData } from "@/services";

export const changePasswordFn = (payload: ChangePassword) => {
  return patchData<BareResponse>("/user/change-password", payload);
};
