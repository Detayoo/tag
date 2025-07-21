import { getData } from "@/services";

export const getStatusFn = () => {
  return getData("/sector");
};

export const getSectorFn = ({
  page,
  size,
  sectorId,
}: {
  page: number;
  size: number;
  sectorId?: string;
}) => {
  const params: any = {};

  if (page) params.page = page;
  if (size) params.size = size;
  if (sectorId) params.sectorId = sectorId;

  return getData("/tag/sector", params);
};

export const getSectorDetailFn = ({
  tagNumber,
  registrationNumber,
}: {
  tagNumber: string;
  registrationNumber: number;
}) => {
  const params: any = {};

  if (tagNumber) params.tagNumber = tagNumber;
  if (registrationNumber) params.registrationNumber = registrationNumber;

  return getData("/tag", params);
};
