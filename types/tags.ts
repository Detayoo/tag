import { PaginationType } from ".";

export type SectorTag = {
  id: string;
  name: string;
  type: string;
  address: string;
  category: string;
  carMake: string;
  model: string;
  registrationNumber: string;
  carRegisteredName: string;
  tagNumber: string;
  status: string;
  nextRenewalDue: string;
  createdAt: string;
};

export type SectorTags = {
  status: true;
  data: PaginationType & {
    tags: SectorTag[];
  };
};
