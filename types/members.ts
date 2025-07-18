import { PaginationType } from ".";

export type Members = {
  status: boolean;
  data: {
    team: PaginationType & {
      members: Array<{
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
      }>;
    };
  };
};

export type ManageMember = {
  userId: string;
  status: "SUSPENDED" | "ENABLED";
};
