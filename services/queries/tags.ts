import { getData } from "@/services";
import { SectorTags } from "@/types";

export const getSectorTagsFn = ({
  page,
  size,
}: {
  page: number;
  size: number;
}) => {
  const params: {
    page: number;
    size: number;
  } = {
    page,
    size,
  };
  return getData<SectorTags>(`/tag/sector`, params);
};
