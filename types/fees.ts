export type Fee = {
  data: {
    id: string;
    type: "residential" | "non-residential";
    description: string;
    amount: number;
    createdAt: string;
  };
};
