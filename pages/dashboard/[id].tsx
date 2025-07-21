import { EmptyList, FetchError, Pagination } from "@/components";
import { BigLoader } from "@/components/Loader";
import DashboardLayout from "@/layout/DashboardLayout";
import { getSectorFn } from "@/services/queries/sectors";
import { useQueries } from "@tanstack/react-query";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";

const SectionManagers = () => {
  const Router = useRouter();
  const params = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(50);
  const [itemOffset, setItemOffset] = useState(0);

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
          errorCode={403}
          message="Error Fetching Tags"
        />
      );
    }

    if (list.length === 0) {
      return <EmptyList message1="No Tag Found" />;
    }

    return (
      <>
        {list?.map((each: any) => (
          <div
            key={each?.id}
            className="px-[20px] text-[12px] py-[7px] border-b border-border zebra flex"
          >
            <p className="w-[10%] pr-[10px]">{each?.tagNumber || ""}</p>
            <p className="w-[15%] pr-[10px]">{each?.carRegisteredName || ""}</p>
            <p className="w-[15%] pr-[10px]">{each?.name || ""}</p>
            <p className="w-[12%] pr-[10px]">
              {each?.registrationNumber || ""}
            </p>
            <p className="w-[10%] pr-[10px]">{each?.carMake || ""}</p>
            <p className="w-[10%] pr-[10px]">{each?.model || ""}</p>
            <p className="w-[13%] pr-[10px] capitalize">
              {each?.category || ""}
            </p>
            <div className="w-[10%] pr-[10px]">
              <p
                className={`${
                  each?.status === "paid" ? "text-green-500" : "text-red-500"
                } capitalize`}
              >
                {each?.status || ""}
              </p>
            </div>

            <div className="w-[5%]">
              <Image width={24} height={24} src="/icons/more.svg" alt="more" />
            </div>
          </div>
        ))}
      </>
    );
  };

  return (
    <DashboardLayout title="Sector 1">
      <div>
        <h3 className="text-[18px] mb-[10px] font-[500]">Tags List</h3>
        <div className="flex justify-between flex-row-reverse">
          {/* <form className="flex items-center text-sm px-4 gap-x-2 border border-border rounded-[3px]">
            <Image src="/icons/search.svg" alt="" width={20} height={20} />
            <input
              type="text"
              placeholder="Search by Tag number"
              //   value={search}
              //   onChange={(e) => setSearch(e.target.value)}
              className="p-2 rounded-[3px] placeholder:text-[#2D424D4D] border-none outline-none"
            />
          </form> */}

          <div className="flex gap-[10px]">
            <button className="bg-[#fb9701] text-white px-[20px] border border-[#fb9701] py-[10px] flex gap-[5px] cursor-pointer items-center rounded-[5px]">
              <Image width={24} height={24} alt="add" src="/icons/plus.svg" />
              <p className="font-[500]">New New Tag</p>
            </button>

            <button className="border border-[#fb9701] text-[#fb9701] px-[20px] py-[10px] flex gap-[5px] cursor-pointer items-center rounded-[5px]">
              <Image
                width={24}
                height={24}
                alt="add"
                src="/icons/clipboard-text.svg"
              />
              <p className="font-[500]">Import Tags</p>
            </button>
          </div>
        </div>

        <div className="mt-[20px] pb-[10px] rounded-[5px] border border-border">
          <div className="px-[20px] font-[500] text-[12px] py-[10px] border-b border-border bg-[#f3f4f8] flex">
            <p className="w-[10%] pr-[10px]">Tag Number</p>
            <p className="w-[15%] pr-[10px]">Car Registered Name</p>
            <p className="w-[15%] pr-[10px]">User Name</p>
            <p className="w-[12%] pr-[10px]">Registration</p>
            <p className="w-[10%] pr-[10px]">Car Make</p>
            <p className="w-[10%] pr-[10px]">Car Model</p>
            <p className="w-[13%] pr-[10px]">Category</p>
            <p className="w-[10%] pr-[10px]">Status</p>
            <p className="w-[5%] pr-[10px]">Action</p>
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
    </DashboardLayout>
  );
};

export default SectionManagers;
