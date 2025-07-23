import { PaginationType } from ".";

export type CreateInviteType = {
  firstName: string;
  lastName: string;
  email: string;
  role?: string;
  sectorId?: string;
};

export type CreateTagProfileType = {
  name: string;
  category: string;
  address: string;
  sectorId: string;
  carMake: string;
  model: string;
  registrationNumber: string;
  carRegisteredName: string;
  tagNumber: string;
};

export type Invite = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  reference: string;
  roleAssigned: string;
};

export type Invites = {
  status: true;
  data: PaginationType & {
    invites: Invite[];
  };
};

export type SingleInvite = {
  status: boolean;
  data: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    createdAt: string;
    roleAssigned: string;
  };
};

export type AcceptInvite = {
  reference: string;
  password: string;
};

export type SectorsType = {
  data: {
    id: string;
    name: string;
  }[];
};
