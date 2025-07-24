import { PaginationType } from ".";

export type Member = {
  id: string;
  name: string;
  email: string;
  role: "sector_controller" | "opra";
  isVerified: boolean;
  isSuspended: boolean;
  isSuperAdmin: boolean;
  sectorId: string | null;
  sector: {
    id: string;
    name: string;
  } | null;
};

export type Members = {
  status: boolean;
  data: PaginationType & {
    team: Member[];
  };
};

export type ManageMember = {
  userId: string;
  status: "SUSPENDED" | "ENABLED";
};

export type ChangeFeeType = {
  type: string;
  amount: string;
  description: string;
};

export type BulkTags = {
  ids: string[];
  batchReference: string;
};

export type paymentInit = {
  ids: string[];
};
