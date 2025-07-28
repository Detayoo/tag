import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import DashboardLayout from "@/layout/DashboardLayout";
import { Title } from "@/components/Title";
import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";
import { useMutation, useQuery } from "@tanstack/react-query";
import { initiatePayment } from "@/services/queries/payments";
import Image from "next/image";
import { ListLoader } from "@/components/Loader";
import { getSectorTagsFn } from "@/services";
import { EmptyList, FetchError, Pagination } from "@/components";
import { extractError, toastMessage } from "@/utils";

export const naira = <>&#8358;</>;

const Payments = () => {
  const router = useRouter();
  const PARAMS = router.query;
  const [perPage, setPerPage] = useState(50);
  const [itemOffset, setItemOffset] = useState(0);
  const [currentPage, setCurrentPage] = useState(() =>
    PARAMS?.page ? +PARAMS?.page : 1
  );

  const [selectedId, setSelectedId] = useState<string[]>([]);
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["tags", currentPage, perPage],
    queryFn: () =>
      getSectorTagsFn({
        page: currentPage,
        size: perPage,
      }),
    enabled: !!currentPage,
  });

  const tags = data?.data?.tags;
  const totalRecords = data?.data?.totalRecords ?? 0;

  useEffect(() => {
    if (!PARAMS?.page) return;
    if (!isNaN(+PARAMS?.page)) {
      setCurrentPage(+PARAMS?.page);
      const offset = perPage * (+PARAMS?.page - 1);
      setItemOffset(offset);
    }
  }, [PARAMS?.page]);

  const handlePageClick = ({ selected }: { selected: number }) => {
    if (!data?.data) return;
    const newOffset = (selected * perPage) % data?.data?.totalRecords;
    setItemOffset(newOffset);
    setCurrentPage(selected + 1);
    const query = { page: selected + 1 };

    router.push({
      pathname: "/sector/payments",
      query,
    });
  };

  const { mutateAsync, isPending } = useMutation({
    mutationFn: initiatePayment,
    onSuccess: (data) => {
      if (data?.data?.paylink) {
        window.open(data.data.paylink, "_blank");
      }
      toastMessage("success", "Payment Initiated");
      setSelectedId([]);
      refetch();
    },

    onError: (error) => {
      toastMessage("error", extractError(error));
      setSelectedId([]);
    },
  });

  const handleInitiatePayment = async () => {
    try {
      await mutateAsync({
        ids: selectedId,
      });
    } catch (err) {}
  };

  const selectAll = () => {
    if (!tags) return;

    // Get all IDs of tags that are NOT paid
    const unpaidTagIds = tags
      .filter((tag: any) => tag.status !== "paid")
      .map((tag: any) => tag.id);

    // If all unpaid IDs are already selected => deselect all
    const allSelected = unpaidTagIds.every((id) => selectedId.includes(id));

    if (allSelected) {
      // Remove all unpaid IDs from selectedId
      setSelectedId((prev) => prev.filter((id) => !unpaidTagIds.includes(id)));
    } else {
      // Add all unpaid IDs
      setSelectedId(unpaidTagIds);
    }
  };
  const renderTable = () => {
    if (isFetching) {
      return <ListLoader message="Fetching tags..." />;
    }

    if (isError) {
      return (
        <FetchError message="Error fetching tags" refetch={() => refetch()} />
      );
    }

    if (tags?.length === 0) {
      return (
        <EmptyList
          message1="No tags to display"
          message2="Tags will be displayed here once available."
        />
      );
    }

    return (
      <>
        {tags?.map((tag: any) => {
          const isSelected = selectedId.includes(tag.id);

          const toggleSelectedId = () => {
            if (isSelected) {
              setSelectedId((prev) => prev.filter((id) => id !== tag.id));
            } else {
              setSelectedId((prev) => [...prev, tag.id]);
            }
          };

          return (
            <div
              key={tag?.id}
              className="py-[14px] border-b border-b-[#00042D0D] px-4 font-onest-medium text-[12px] flex justify-between md:w-full 2xs:max-w-[130%] w-[230%] relative"
            >
              <div className="w-[3%] flex justify-center items-center">
                {tag?.status === "paid" ? null : (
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
                )}
              </div>
              <p className="w-[15%] pl-2">{tag?.name}</p>
              <p className="w-[15%] pl-2">{tag?.carRegisteredName}</p>
              <p className="w-[10%] pl-2">{tag?.tagNumber}</p>
              <p className="w-[15%] pl-2">{tag?.registrationNumber}</p>
              <p className="w-[20%] pl-2">{tag?.address}</p>
              <div className={`w-[10%] pl-2 capitalize`}>
                <div
                  className={`text-center rounded-[5px] text-white py-[6px] ${
                    tag?.status === "paid" ? "bg-green-500" : "bg-red-500"
                  }`}
                >
                  {tag?.status}
                </div>
              </div>
            </div>
          );
        })}
      </>
    );
  };

  const renderMobileTable = () => {
    if (isFetching) {
      return <ListLoader message="Fetching tags..." />;
    }

    if (isError) {
      return (
        <FetchError message="Error fetching tags" refetch={() => refetch()} />
      );
    }

    if (tags?.length === 0) {
      return (
        <EmptyList
          message1="No tags to display"
          message2="Tags will be displayed here once available."
        />
      );
    }

    return (
      <div className="mt-[20px] px-[10px]">
        <div className="flex flex-row-reverse mb-[10px]">
          <div className="flex items-center gap-[5px]">
            <p>Select All</p>

            <button
              onClick={selectAll}
              className={`border border-border rounded-[4px] cursor-pointer flex justify-center items-center w-[20px] h-[20px] ${
                tags?.every((tag: any) => selectedId.includes(tag.id))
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

        {tags?.map((tag: any) => {
          const isSelected = selectedId.includes(tag.id);

          const toggleSelectedId = () => {
            if (isSelected) {
              setSelectedId((prev) => prev.filter((id) => id !== tag.id));
            } else {
              setSelectedId((prev) => [...prev, tag.id]);
            }
          };

          return (
            <div
              key={tag?.id}
              className="relative mb-[0] w-full flex justify-between gap-[8px] border-b border-border py-[10px]"
            >
              <div className="flex-1">
                <div className="flex items-center gap-[10px]">
                  <h3 className="text-[14px] font-[600] opacity-70">
                    Tag Number/Name:
                  </h3>
                  <div className="flex">
                    <Image
                      width={15}
                      height={15}
                      alt="image"
                      src="/icons/nav/tags.svg"
                    />
                    <p className="text-[14px] capitalize flex-1 truncate">
                      {tag?.tagNumber} / {tag?.name || ""}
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
                        tag?.status === "paid"
                          ? "text-green-600"
                          : "text-red-600"
                      } `}
                    >
                      {tag?.status}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                {tag?.status === "paid" ? null : (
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
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <DashboardLayout title="Payments">
      <Title name="Payments" description="Manage your preferences" />
      <div className="mt-5 bg-white py-5 rounded-[10px]">
        <div className="flex flex-row-reverse px-[20px]">
          <div className="flex gap-[10px]">
            <button
              onClick={() =>
                selectedId?.length === 0
                  ? toastMessage("error", "No Tag(s) Selected")
                  : handleInitiatePayment()
              }
              disabled={selectedId?.length === 0}
              className={`flex gap-[7px] cursor-pointer rounded-[5px] items-center py-[10px] px-[15px] border text-white border-[#0D1430] bg-[#0D1430] ${
                selectedId?.length === 0 ? "opacity-60" : ""
              }`}
            >
              <Image
                width={20}
                height={20}
                alt="eye"
                src="/icons/checked.svg"
              />

              <p className="text-[13px] text-white">
                {isPending ? "Initiating..." : "Initiate Payment"}
              </p>
            </button>
          </div>
        </div>
        <div className="hidden max-sm:block">{renderMobileTable()}</div>

        <div className={`mt-2 w-full overflow-x-auto max-sm:hidden`}>
          <div className="bg-table-header py-[14px] px-4 font-onest-medium text-[12px] flex justify-between md:w-full 2xs:max-w-[130%] w-[230%] uppercase">
            <div className="w-[3%] pl-2">
              <button
                onClick={selectAll}
                className={`border border-border rounded-[4px] cursor-pointer flex justify-center items-center w-[20px] h-[20px] ${
                  tags
                    ?.filter((tag: any) => tag.status !== "paid")
                    .every((tag) => selectedId.includes(tag.id))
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
            <p className="w-[15%] pl-2">name</p>
            <p className="w-[15%] pl-2">car Registered Name</p>
            <p className="w-[10%] pl-2">tag number</p>
            <p className="w-[15%] pl-2">registration no.</p>
            <p className="w-[20%] pl-2">address</p>
            <p className="w-[10%] pl-2"></p>
          </div>
          <div>{renderTable()}</div>
        </div>
        <div className="px-4">
          <Pagination
            isFetching={isFetching}
            itemOffset={itemOffset}
            currentItems={tags ?? []}
            currentPage={currentPage - 1}
            perPage={perPage}
            pageCount={totalRecords ? Math.ceil(totalRecords / perPage) : 1}
            totalRecords={totalRecords ?? 0}
            handlePageClick={handlePageClick}
            handlePerPage={(e: any) => {
              const query: any = { page: 1 };
              setPerPage(e.target.value);
              setCurrentPage(1);
              router.push({
                pathname: "/sector/payments",
                query,
              });
            }}
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AuthenticatedRoute(Payments);
