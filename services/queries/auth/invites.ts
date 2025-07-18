import { deleteData, getData, postData } from "@/services";
import {
  AcceptInvite,
  CreateInviteType,
  Invites,
  BareResponse,
  SingleInvite,
} from "@/types";

export const getInvitesFn = ({
  page,
  size,
}: {
  page: number;
  size: number;
}) => {
  const params = {
    page,
    size: size,
  };
  return getData<Invites>("/invites", params);
};

export const acceptInviteFn = (payload: AcceptInvite) => {
  return postData<BareResponse>("/invites/accept", payload);
};

export const createInviteFn = (payload: CreateInviteType) => {
  return postData<BareResponse>("/invites", payload);
};

export const deleteInviteFn = (id: string) => {
  return deleteData<BareResponse>("/invites", { id });
};

export const getSingleInviteFn = (reference: string) => {
  return getData<SingleInvite>(`/invite/single?reference=${reference}`);
};
