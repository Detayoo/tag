import { deleteData, getData, patchData, postData } from "@/services";
import { BareResponse, BulkTags, CreateTagProfileType } from "@/types";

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

export const getParsedReferenceFn = ({
  page,
  size,
  batchReference,
}: {
  page: number;
  size: number;
  batchReference?: string;
}) => {
  const params: any = {};

  if (page) params.page = page;
  if (size) params.size = size;
  if (batchReference) params.batchReference = batchReference;

  return getData("/tag/upload", params);
};

export const getSectorDetailFn = ({
  tagNumber,
  registrationNumber,
}: {
  tagNumber?: string;
  registrationNumber?: string;
}) => {
  const params: any = {};

  if (tagNumber) params.tagNumber = tagNumber;
  if (registrationNumber) params.registrationNumber = registrationNumber;

  return getData("/tag", params, false);
};

export const deleteTagFn = (id: string) => {
  return deleteData<BareResponse>("/tag", { id });
};

export const deleteBatchTagFn = (payload: BulkTags) => {
  return deleteData<BareResponse>("/tag/upload", payload);
};

export const approveBatchTagFn = (payload: BulkTags) => {
  return patchData<BareResponse>("/tag/upload", payload);
};

export const createTagProfileFn = (payload: CreateTagProfileType) => {
  return postData<BareResponse>("/tag", payload);
};

export const createBulkTagFn = (formData: FormData) => {
  return postData("/tag/upload", formData, true, true);
};
