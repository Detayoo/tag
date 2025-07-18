import { BareResponse, ManageMember, Members } from "@/types";
import { getData, patchData, postData } from "@/services";

export const getMembersFn = ({
  page,
  size,
}: {
  page: number;
  size: number;
}) => {
  const params = { page, size: size };
  return getData<Members>("/user/team", params);
};

export const manageMemberFn = (payload: ManageMember) => {
  return patchData<BareResponse>("/user/team", payload);
};