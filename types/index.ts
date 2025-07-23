export * from "./invites";
export * from "./auth";
export * from "./members";
export * from "./settings";
export * from "./tags"; 

export type PaginationType = {
  perPage: number;
  currentPage: number;
  totalRecords: number;
  totalPages: number;
};

export type BareResponse = {
  status: boolean;
  message: string;
  messages: string;
};
