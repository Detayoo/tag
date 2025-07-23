import { BareResponse, ManageMember, Members } from "@/types";
import { getData, patchData } from "@/services";

export const getMembersFn = ({
  page,
  size,
  role,
}: {
  page: number;
  size: number;
  role?: string;
}) => {
  const params = { page, size: size, role: role };
  return getData<Members>("/user/team", params);
};

export const manageMemberFn = (payload: ManageMember) => {
  return patchData<BareResponse>("/user/team", payload);
};
