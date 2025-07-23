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
  const [perPage, setPerPage] = useState(50);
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
                    isSelected ? "bg-[#fb9701]" : ""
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

  return (
    <div>
      <Header title="Batch List" />
      <div className="p-[20px]">
        <div>
          <div className="flex flex-row-reverse">
            <div className="flex gap-[10px]">
              <button
                onClick={() =>
                  selectedId?.length === 0
                    ? toastMessage("error", "No Tag(s) Selected")
                    : handleApproveTag()
                }
                className="flex gap-[7px] cursor-pointer rounded-[5px] items-center py-[10px] px-[15px] border text-white border-[#fb9701] bg-[#fb9701]"
              >
                <Image
                  width={20}
                  height={20}
                  alt="eye"
                  src="/icons/checked.svg"
                />

                <p className="text-[13px] text-white">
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
                />

                <p className="text-[13px]">
                  {isPending ? "Deleting..." : "Delete Selected Tags"}{" "}
                </p>
              </button>
            </div>
          </div>
          <div className="mt-[20px] pb-[10px] rounded-[5px] border border-border">
            <div className="px-[10px] font-[500] text-[12px] py-[10px] border-b border-border bg-[#f3f4f8] flex">
              <div className="w-[3%]"></div>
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
                  Router.push(`/dashboard/${params?.id}`);
                }}
              />
            </div>
          </div>
        </div>
        {/* <TagDetails
          registrationNumber={regNumber}
          showModal={showModal}
          closeModal={() => setShowModal(false)}
          tagNumber={tagNumber}
        />

        <CreateNewTag
          refetch={sectorList?.refetch}
          sectorId={`${params?.id}`}
          showModal={showCreateModal}
          closeModal={() => setShowCreateModal(false)}
        />

        <CreateNewBulkTags
          sectorId={`${params?.id}`}
          closeModal={() => setShowCreateBulk(false)}
          showModal={showCreateBulk}
        /> */}
      </div>
    </div>
  );
};

export default TagReference;
