import { PaginationType } from ".";

export type CreateInviteType = {
  firstName: string;
  lastName: string;
  email: string;
  role?: "sector_controller";
  sectorId?: string;
};

export type Invites = {
  status: true;
  data: PaginationType & {
    invites: Array<{
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      createdAt: string;
      reference: string;
      roleAssigned: string;
    }>;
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
