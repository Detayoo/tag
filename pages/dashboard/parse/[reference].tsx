import { EmptyList, FetchError, Pagination } from "@/components";
import { BigLoader } from "@/components/Loader";
import {
  approveBatchTagFn,
  deleteBatchTagFn,
  getParsedReferenceFn,
} from "@/services/queries/sectors";
import { extractError, toastMessage } from "@/utils";
import { useMutation, useQueries } from "@tanstack/react-query";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { Header } from "@/components/Header";

const TagReference = () => {
  const Router = useRouter();
  const params = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(500);
  const [itemOffset, setItemOffset] = useState(0);
  const [selectedId, setSelectedId] = useState<string[]>([]);

  const [sectorList] = useQueries({
    queries: [
      {
        queryFn: () =>
          getParsedReferenceFn({
            page: currentPage,
            size: perPage,
            batchReference: `${params?.reference}`,
          }),
        queryKey: ["reference list", currentPage, perPage],
        enabled: !!params?.reference,
      },
    ],
  });

  const list = sectorList?.data?.data?.tags;

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteBatchTagFn,
    onSuccess: (data) => {
      toastMessage("success", data?.message);
      sectorList?.refetch();
      setSelectedId([]);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
      setSelectedId([]);
    },
  });

  const { mutateAsync: approveMutate, isPending: approvePending } = useMutation(
    {
      mutationFn: approveBatchTagFn,
      onSuccess: (data) => {
        toastMessage("success", data?.messages);
        setSelectedId([]);
        Router.back();
      },
      onError: (error) => {
        toastMessage("error", extractError(error));
        setSelectedId([]);
      },
    }
  );

  const handleDeleteTag = async () => {
    try {
      await mutateAsync({
        ids: selectedId,
        batchReference: `${params?.reference}`,
      });
    } catch (err) {}
  };

  const handleApproveTag = async () => {
    try {
      await approveMutate({
        ids: selectedId,
        batchReference: `${params?.reference}`,
      });
    } catch (err) {}
  };

  const selectAll = () => {
    if (!list) return;

    const allTagIds = list.map((tag: any) => tag.id);

    const allSelected = allTagIds.every((id: string) =>
      selectedId.includes(id)
    );

    if (allSelected) {
      setSelectedId([]);
    } else {
      setSelectedId(allTagIds);
    }
  };

  const handlePageClick = ({ selected }: { selected: number }) => {
    if (!sectorList?.data) return;
    const newOffset =
      (selected * perPage) % sectorList?.data?.data?.totalRecords;
    setItemOffset(newOffset);
    setCurrentPage(selected + 1);
    Router.push(`/dashboard/parse/${params?.reference}`);
  };

  const renderTable = () => {
    if (sectorList?.isFetching) {
      return <BigLoader />;
    }

    if (sectorList?.isError) {
      return (
        <FetchError
          refetch={() => sectorList?.refetch()}
          message="Error Fetching Tags"
        />
      );
    }

    if (list?.length === 0) {
      return <EmptyList message1="No Tag Found" />;
    }

    return (
      <>
        {list?.map((each: any) => {
          const isSelected = selectedId.includes(each.id);

          const toggleSelectedId = () => {
            if (isSelected) {
              setSelectedId((prev) => prev.filter((id) => id !== each.id));
            } else {
              setSelectedId((prev) => [...prev, each.id]);
            }
          };

          return (
            <div
              key={each?.id}
              className="px-[10px] text-[12px] py-[7px] border-b border-border zebra flex"
            >
              <div className="w-[3%] flex justify-center items-center">
                <button
                  onClick={toggleSelectedId}
                  className={`border border-border rounded-[4px] cursor-pointer flex justify-center items-center w-[20px] h-[20px] ${
                    isSelected ? "bg-[#0D1430]" : ""
                  }`}
                >
                  {isSelected && (
                    <Image
                      width={10}
                      height={10}
                      alt="checked"
                      src="/icons/checked.svg"
                    />
                  )}
                </button>
              </div>
              <p
                className={`w-[10%] pr-[10px] ${
                  !each?.parsedFields?.TAG_NUMBER?.isValid ? "bg-red-200" : ""
                }`}
              >
                {each?.parsedFields?.TAG_NUMBER?.value || ""}
              </p>
              <p
                className={`w-[15%] pr-[10px] ${
                  !each?.parsedFields?.CAR_REGISTERED_NAME?.isValid
                    ? "bg-red-200"
                    : ""
                }`}
              >
                {each?.parsedFields?.CAR_REGISTERED_NAME?.value || ""}
              </p>
              <p
                className={`w-[15%] pr-[10px] ${
                  !each?.parsedFields?.NAME?.isValid ? "bg-red-200" : ""
                }`}
              >
                {each?.parsedFields?.NAME?.value || ""}
              </p>
              <p
                className={`w-[12%] pr-[10px] ${
                  !each?.parsedFields?.REGISTRATION_NUMBER?.isValid
                    ? "bg-red-200"
                    : ""
                }`}
              >
                {each?.parsedFields?.REGISTRATION_NUMBER?.value || ""}
              </p>
              <p
                className={`w-[10%] pr-[10px] ${
                  !each?.parsedFields?.CAR_MAKE?.isValid ? "bg-red-200" : ""
                }`}
              >
                {each?.parsedFields?.CAR_MAKE?.value || ""}
              </p>
              <p
                className={`w-[10%] pr-[10px] ${
                  !each?.parsedFields?.MODEL?.isValid ? "bg-red-200" : ""
                }`}
              >
                {each?.parsedFields?.MODEL?.value || ""}
              </p>
              <p
                className={`w-[13%] pr-[10px] capitalize ${
                  !each?.parsedFields?.CATEGORY?.isValid ? "bg-red-200" : ""
                }`}
              >
                {each?.parsedFields?.CATEGORY?.value || ""}
              </p>
              <div
                className={`w-[12%] pr-[10px] ${
                  !each?.parsedFields?.ADDRESS?.isValid ? "bg-red-200" : ""
                }`}
              >
                <p className={`capitalize`}>
                  {each?.parsedFields?.ADDRESS?.value || ""}
                </p>
              </div>
            </div>
          );
        })}
      </>
    );
  };

  const renderMobileTable = () => {
    if (sectorList?.isFetching) {
      return <BigLoader />;
    }

    if (sectorList?.isError) {
      return (
        <FetchError
          refetch={() => sectorList?.refetch()}
          message="Error Fetching Tags"
        />
      );
    }

    if (list?.length === 0) {
      return <EmptyList message1="No Tag Found" />;
    }

    return (
      <div className="mt-[20px] px-[10px] max-2xs:p-0">
        <div className="flex flex-row-reverse mb-[10px]">
          <div className="flex items-center gap-[5px]">
            <p>Select All</p>

            <button
              onClick={selectAll}
              className={`border border-border rounded-[4px] cursor-pointer flex justify-center items-center w-[20px] h-[20px] ${
                list?.every((tag: any) => selectedId.includes(tag.id))
                  ? "bg-[#0D1430]"
                  : ""
              }`}
            >
              <Image
                width={10}
                height={10}
                alt="checked"
                src="/icons/checked.svg"
              />
            </button>
          </div>
        </div>
        {list?.map((each: any) => {
          const isSelected = selectedId.includes(each.id);

          const toggleSelectedId = () => {
            if (isSelected) {
              setSelectedId((prev) => prev.filter((id) => id !== each.id));
            } else {
              setSelectedId((prev) => [...prev, each.id]);
            }
          };
          return (
            <div
              key={each?.id}
              className="relative mb-[0] w-full flex justify-between gap-[8px] border-b border-border py-[10px]"
            >
              <div className="flex-1">
                <div className="flex items-center gap-[10px]">
                  <h3 className="text-[14px] font-[600]">
                    Tag Number/Car Reg:
                  </h3>
                  <div className="flex">
                    <Image
                      width={15}
                      height={15}
                      alt="image"
                      src="/icons/nav/tags.svg"
                      className=""
                    />

                    <p className="text-[14px] flex-1 truncate">
                      {each?.parsedFields?.TAG_NUMBER?.isValid ? (
                        each?.parsedFields?.TAG_NUMBER?.value
                      ) : (
                        <span className="text-red-600">Error</span>
                      )}
                      /
                      {each?.parsedFields?.REGISTRATION_NUMBER?.isValid ? (
                        each?.parsedFields?.REGISTRATION_NUMBER?.value
                      ) : (
                        <span className="text-red-600">Error</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex mt-[5px] items-center gap-[10px]">
                  <h3 className="text-[12px] opacity-60 font-[600]">
                    Car Make/Model:
                  </h3>
                  <div className="flex">
                    <p className="text-[12px] flex-1 truncate">
                      {each?.parsedFields?.CAR_MAKE?.isValid ? (
                        each?.parsedFields?.CAR_MAKE?.value
                      ) : (
                        <span className="text-red-600">Error</span>
                      )}
                      /
                      {each?.parsedFields?.MODEL?.isValid ? (
                        each?.parsedFields?.MODEL?.value
                      ) : (
                        <span className="text-red-600">Error</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex mt-[5px] items-center gap-[10px]">
                  <h3 className="text-[12px] opacity-60 font-[600]">
                    Name/Category:
                  </h3>
                  <div className="flex">
                    <p className="text-[12px] flex-1 truncate">
                      {each?.parsedFields?.NAME?.isValid ? (
                        each?.parsedFields?.NAME?.value
                      ) : (
                        <span className="text-red-600">Error</span>
                      )}
                      /
                      {each?.parsedFields?.CATEGORY?.isValid ? (
                        each?.parsedFields?.CATEGORY?.value
                      ) : (
                        <span className="text-red-600">Error</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-[5px]">
                <button
                  onClick={toggleSelectedId}
                  className={`border border-border rounded-[4px] cursor-pointer flex justify-center items-center w-[20px] h-[20px] ${
                    isSelected ? "bg-[#0D1430]" : ""
                  }`}
                >
                  {isSelected && (
                    <Image
                      width={10}
                      height={10}
                      alt="checked"
                      src="/icons/checked.svg"
                    />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div>
      <Header title="Batch List" />
      <div className="p-[20px]">
        <div>
          <button
            onClick={() => Router.back()}
            className="flex items-center cursor-pointer gap-[10px]"
          >
            <Image width={24} height={24} alt="back" src="/icons/back.svg" />
            <p className="font-[600]">Back</p>
          </button>
          <div className="flex mt-3 flex-row-reverse">
            <div className="flex gap-[10px]">
              <button
                onClick={() =>
                  selectedId?.length === 0
                    ? toastMessage("error", "No Tag(s) Selected")
                    : handleApproveTag()
                }
                className="flex gap-[7px] cursor-pointer rounded-[5px] items-center py-[10px] px-[15px] border text-white border-[#0D1430] bg-[#0D1430]"
              >
                <Image
                  width={20}
                  height={20}
                  alt="eye"
                  src="/icons/checked.svg"
                  className="max-2xs:hidden"
                />

                <p className="text-[13px] text-white max-2xs:text-[12px]">
                  {approvePending ? "Approving..." : "Approve Selected Tags"}{" "}
                </p>
              </button>

              <button
                onClick={() =>
                  selectedId?.length === 0
                    ? toastMessage("error", "No Tag(s) Selected")
                    : handleDeleteTag()
                }
                className="flex gap-[7px] cursor-pointer rounded-[5px] items-center py-[10px] px-[15px] border text-[#C60707] border-[#C60707]"
              >
                <Image
                  width={24}
                  height={24}
                  alt="eye"
                  src="/icons/trash.svg"
                  className="max-2xs:hidden"
                />

                <p className="text-[13px] max-2xs:text-[12px]">
                  {isPending ? "Deleting..." : "Delete Selected Tags"}
                </p>
              </button>
            </div>
          </div>
          <div className="mt-[20px] pb-[10px]">
            <div className="hidden max-sm:block">{renderMobileTable()}</div>

            <div className="max-sm:hidden">
              <div className="px-[10px] font-[500] text-[12px] py-[10px] bg-table-header flex ">
                <div className="w-[3%] flex justify-center">
                  <button
                    onClick={selectAll}
                    className={`border border-border rounded-[4px] cursor-pointer flex justify-center items-center w-[20px] h-[20px] ${
                      list?.every((tag: any) => selectedId.includes(tag.id))
                        ? "bg-[#0D1430]"
                        : ""
                    }`}
                  >
                    <Image
                      width={10}
                      height={10}
                      alt="checked"
                      src="/icons/checked.svg"
                    />
                  </button>
                </div>
                <p className="w-[10%] pr-[10px]">Tag Number</p>
                <p className="w-[15%] pr-[10px]">Car Registered Name</p>
                <p className="w-[15%] pr-[10px]">User Name</p>
                <p className="w-[12%] pr-[10px]">Registration</p>
                <p className="w-[10%] pr-[10px]">Car Make</p>
                <p className="w-[10%] pr-[10px]">Car Model</p>
                <p className="w-[13%] pr-[10px]">Category</p>
                <p className="w-[12%] pr-[10px]">Address</p>
              </div>

              {renderTable()}
            </div>

            <div className="px-4">
              <Pagination
                isFetching={sectorList?.isFetching}
                itemOffset={itemOffset}
                currentItems={list ?? []}
                currentPage={currentPage - 1}
                perPage={perPage}
                pageCount={
                  sectorList?.data?.data?.totalRecords
                    ? Math.ceil(sectorList?.data?.data?.totalRecords / perPage)
                    : 1
                }
                totalRecords={sectorList?.data?.data?.totalRecords ?? 0}
                handlePageClick={handlePageClick}
                handlePerPage={(e) => {
                  setPerPage(e.target.value);
                  Router.push(`/dashboard/parse/${params?.reference}`);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TagReference;
