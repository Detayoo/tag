import { deleteData, getData, postData } from "@/services";
import {
  AcceptInvite,
  CreateInviteType,
  Invites,
  BareResponse,
  SingleInvite,
  SectorsType,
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
  return getData<Invites>("/invite", params);
};

export const acceptInviteFn = (payload: AcceptInvite) => {
  return postData<BareResponse>("/invite/create-account", payload);
};

export const createInviteFn = (payload: CreateInviteType) => {
  return postData<BareResponse>("/invite", payload);
};

export const deleteInviteFn = (reference: string) => {
  return deleteData<BareResponse>("/invite", { reference });
};

export const getSingleInviteFn = (reference: string) => {
  return getData<SingleInvite>(
    `/invite/single?reference=${reference}`,
    null,
    false
  );
};

export const getAllSectorsFn = () => {
  return getData<SectorsType>("/sector");
};
