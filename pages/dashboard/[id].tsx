import { EmptyList, FetchError, Pagination } from "@/components";
import { BigLoader } from "@/components/Loader";
import DashboardLayout from "@/layout/DashboardLayout";
import { CreateNewTag } from "@/modals/CreateNewTag";
import { TagDetails } from "@/modals/TagDetails";
import { deleteTagFn, getSectorFn } from "@/services/queries/sectors";
import { extractError, toastMessage } from "@/utils";
import { useMutation, useQueries } from "@tanstack/react-query";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { CreateNewBulkTags } from "@/modals/CreateBulktags";
import { SectorTag } from "@/types";
import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";
import { ConfirmDeleteModal } from "@/modals/ConfirmDeleteModal";

const SectionManagers = () => {
  const Router = useRouter();
  const params = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(50);
  const [itemOffset, setItemOffset] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showDrop, setShowDrop] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreateBulk, setShowCreateBulk] = useState(false);
  const [selectedTag, setSelectedTag] = useState<SectorTag | null>(null);
  const [showConfirmActionModal, setShowConfirmActionModal] = useState(false);
  const [selectedId, setSelectedId] = useState("");

  const [sectorList] = useQueries({
    queries: [
      {
        queryFn: () =>
          getSectorFn({
            page: currentPage,
            size: perPage,
            sectorId: `${params?.id}`,
          }),
        queryKey: ["sector list", currentPage, perPage],
        enabled: !!params?.id,
      },
    ],
  });

  const list = sectorList?.data?.data?.tags;

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteTagFn,
    onSuccess: (data) => {
      toastMessage("success", data?.messages);
      setShowDrop("");
      setSelectedTag(null);
      setShowDrop("");
      sectorList?.refetch();
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const handleCancelInvite = async (id: string) => {
    try {
      await mutateAsync(id);
    } catch (err) {}
  };

  const handlePageClick = ({ selected }: { selected: number }) => {
    if (!sectorList?.data) return;
    const newOffset =
      (selected * perPage) % sectorList?.data?.data?.totalRecords;
    setItemOffset(newOffset);
    setCurrentPage(selected + 1);
    Router.push(`/dashboard/${params?.id}`);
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
        {list?.map((each: any) => (
          <div
            key={each?.id}
            className="py-[14px] border-b border-b-[#00042D0D] h-[40px] px-4 font-onest-medium text-[12px] flex justify-between max-md:w-[145%] max-2xs:w-[220%]"
          >
            <p className="w-[10%] pr-2">{each?.tagNumber || ""}</p>
            <p className="w-[15%] pr-2">{each?.carRegisteredName || ""}</p>
            <p className="w-[15%] pr-2">{each?.name || ""}</p>
            <p className="w-[12%] pr-2">{each?.registrationNumber || ""}</p>
            <p className="w-[10%] pr-2">{each?.carMake || ""}</p>
            <p className="w-[10%] pr-2">{each?.model || ""}</p>
            <p className="w-[13%] pr-2 capitalize">{each?.category || ""}</p>
            <div className="w-[10%] pr-2">
              <p
                className={`${
                  each?.status === "paid" ? "text-green-500" : "text-red-500"
                } capitalize`}
              >
                {each?.status || ""}
              </p>
            </div>
            <div className="w-[5%] relative"></div>
          </div>
        ))}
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
      <div className="mt-[20px] px-[10px]">
        {list?.map((each: any) => (
          <div
            key={each?.id}
            className="relative mb-[0] w-full flex justify-between gap-[8px] border-b border-border py-[10px]"
          >
            <div className="flex-1">
              <div className="flex items-center gap-[10px]">
                <h3 className="text-[14px] font-[600]">Tag Info:</h3>
                <div className="flex">
                  <Image
                    width={15}
                    height={15}
                    alt="image"
                    src="/icons/nav/tags.svg"
                    className=""
                  />

                  <p className="text-[14px] flex-1 truncate">
                    {each?.tagNumber || ""}/{each?.name || ""}
                  </p>
                </div>
              </div>

              <div className="flex mt-[5px] items-center gap-[10px]">
                <h3 className="text-[12px] opacity-60 font-[600]">
                  Payment status:
                </h3>
                <div className="flex">
                  <Image
                    width={15}
                    height={15}
                    alt="image"
                    src="/icons/nav/money.svg"
                    className=""
                  />

                  <p
                    className={`text-[12px] flex-1 truncate capitalize font-[600] ${
                      each?.status === "paid"
                        ? "text-green-600"
                        : "text-red-600"
                    } `}
                  >
                    {each?.status}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-[5px]">
              <button
                onMouseOver={() => {
                  setSelectedTag(each);
                }}
                onClick={() => {
                  setShowDrop("");
                  setShowModal(true);
                  setSelectedTag(each);
                }}
                className="flex cursor-ponter items-center gap-[10px]"
              >
                <Image width={25} height={25} alt="eye" src="/icons/eye.svg" />
              </button>

              <button
                onClick={() => {
                  setSelectedId(each?.id);
                  setShowConfirmActionModal(true);
                }}
                className="flex cursor-ponter items-center gap-[10px]"
              >
                <Image
                  width={25}
                  height={25}
                  alt="eye"
                  src="/icons/trash.svg"
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <DashboardLayout title="Sector 1">
      <div>
        <button
          onClick={() => Router.back()}
          className="flex items-center cursor-pointer gap-[10px]"
        >
          <Image width={24} height={24} alt="back" src="/icons/back.svg" />
          <p className="font-[600]">Back</p>
        </button>
        <div className="bg-white mt-3 py-[20px]">
          <div className="flex justify-between px-[20px] flex-row-reverse">
            <div className="flex gap-[10px]">
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-[#0D1430] text-white px-[20px] border border-[#0D1430] max:2xs:px-[10px] py-[10px] max:2xs:py-[6px] flex gap-[5px] cursor-pointer items-center rounded-[5px]"
              >
                <Image
                  width={24}
                  height={24}
                  alt="add"
                  src="/icons/plus.svg"
                  className="max-2xs:w-[20px] max-2xs:h-auto"
                />
                <p className="font-[500] max-2xs:text-[13px]">New New Tag</p>
              </button>

              <button
                onClick={() => setShowCreateBulk(true)}
                className="border border-[#0D1430] text-[#0D1430] px-[20px] max:2xs:px-[10px] py-[10px] max:2xs:py-[6px] flex gap-[5px] cursor-pointer items-center rounded-[5px]"
              >
                <Image
                  width={24}
                  height={24}
                  alt="add"
                  src="/icons/clipboard-text.svg"
                  className="max-2xs:w-[20px] max-2xs:h-auto"
                />
                <p className="font-[500] max-2xs:text-[13px]">Import Tags</p>
              </button>
            </div>
          </div>

          <div className="hidden max-2xs:block">{renderMobileTable()}</div>

          <div className="relative w-full max-2xs:hidden">
            <div className="absolute right-0 top-0 w-[10%] max-sm:w-[15%] z-1">
              <div className="py-[14px] h-[45px] bg-[#0D1430] text-white text-center max-md:shadow-md font-onest-medium font-[600] text-[12px]">
                ACTIONS
              </div>
              <div>
                {list?.map((each) => (
                  <div
                    key={each?.id}
                    className="w-full relative py-[14px] shadow-md flex justify-center h-[40px] border-b border-b-[#00042D0D] bg-white font-onest-medium text-[12px]"
                  >
                    <button
                      onClick={() => setShowDrop(each?.id)}
                      className="cursor-pointer"
                    >
                      <Image
                        width={24}
                        height={24}
                        src="/icons/more.svg"
                        alt="more"
                        className="mx-auto"
                      />
                    </button>

                    {showDrop === each?.id && (
                      <div>
                        <div className="absolute right-0 w-[200px] bg-white z-100 flex gap-y-[20px] flex-col rounded-[5px] p-[10px] bottom-0 shadow-md">
                          <button
                            onMouseOver={() => {
                              setSelectedTag(each);
                            }}
                            onClick={() => {
                              setShowDrop("");

                              setShowModal(true);
                              setSelectedTag(each);
                            }}
                            className="flex cursor-ponter items-center gap-[10px]"
                          >
                            <Image
                              width={20}
                              height={20}
                              alt="eye"
                              src="/icons/eye.svg"
                            />
                            <p className="text-[#00A144]">View Details</p>
                          </button>

                          <button
                            onClick={() => handleCancelInvite(each?.id)}
                            className="flex cursor-ponter items-center gap-[10px]"
                          >
                            <Image
                              width={20}
                              height={20}
                              alt="eye"
                              src="/icons/trash.svg"
                            />
                            <p className="text-[#C60707]">
                              {isPending ? "Deleting..." : "Delete"}
                            </p>
                          </button>
                        </div>

                        <div
                          onClick={() => setShowDrop("")}
                          className="fixed left-0 top-0 w-[100vw] h-[100vh]"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className={`mt-2 w-full overflow-x-auto`}>
              <div className="bg-[#0D1430] text-white relative py-[14px] h-[45px] font-[600] px-4 font-onest-medium text-[12px] flex max-md:w-[145%] max-2xs:w-[220%] uppercase">
                <p className="w-[10%] pr-2">Tag Number</p>
                <p className="w-[15%] pr-2">Car Reg Name</p>
                <p className="w-[15%] pr-2">User Name</p>
                <p className="w-[12%] pr-2">Registration</p>
                <p className="w-[10%] pr-2">Car Make</p>
                <p className="w-[10%] pr-2">Car Model</p>
                <p className="w-[13%] pr-2">Category</p>
                <p className="w-[10%] pr-2">Status</p>
                <p className="w-[5%] pr-2"></p>
              </div>
              {renderTable()}
            </div>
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
                Router.push(`/dashboard/${params?.id}`);
              }}
            />
          </div>
        </div>
      </div>
      <TagDetails
        tag={selectedTag}
        showModal={showModal}
        closeModal={() => setShowModal(false)}
      />

      <ConfirmDeleteModal
        showModal={showConfirmActionModal}
        closeModal={() => setShowConfirmActionModal(false)}
        onConfirm={() => {
          handleCancelInvite(selectedId);
          setShowConfirmActionModal(false);
        }}
        isLoading={isPending}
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
      />
    </DashboardLayout>
  );
};

export default AuthenticatedRoute(SectionManagers);
