import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";

import { ListLoader } from "@/components/Loader";
import { EmptyList, FetchError, Pagination } from "@/components";
import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";
import DashboardLayout from "@/layout/DashboardLayout";
import { getSectorTagsFn } from "@/services";
import { formatDate } from "@/utils";
import { SectorTag } from "@/types";
import { TagDetails } from "@/modals";
import { Title } from "@/components/Title";
import Image from "next/image";

const TagsPage = () => {
  const router = useRouter();
  const PARAMS = router.query;
  const [perPage, setPerPage] = useState(50);
  const [itemOffset, setItemOffset] = useState(0);
  const [currentPage, setCurrentPage] = useState(() =>
    PARAMS?.page ? +PARAMS?.page : 1
  );
  const [showTagDetails, setShowTagDetails] = useState(false);
  const [selectedTag, setSelectedTag] = useState<SectorTag | null>(null);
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
      pathname: "/sector/tags",
      query,
    });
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
    if (tags?.length == 0) {
      return (
        <EmptyList
          message1="No tags to display"
          message2="Tags will be displayed here once available."
        />
      );
    }
    return tags?.map((tag) => (
      <div
        key={tag?.id}
        className="py-[14px] border-b border-b-[#00042D0D] px-4 font-onest-medium text-[12px] flex justify-between md:w-full 2xs:max-w-[130%] w-[230%] relative"
      >
        <p className="w-[18%] pl-2">{formatDate(tag?.createdAt)}</p>
        <p className="w-[15%] pl-2">{tag?.name ?? "-"}</p>
        <p className="w-[10%] pl-2">{tag?.tagNumber ?? "-"}</p>
        <p className="w-[13%] pl-2">{tag?.registrationNumber ?? "-"}</p>
        <p className="w-[20%] pl-2 truncate">{tag?.address ?? "-"}</p>
        <p
          className={`w-[10%] pl-2 capitalize ${
            tag?.status === "paid" ? "text-green-500" : "text-red-500"
          }`}
        >
          {tag?.status ?? "-"}
        </p>

        <button
          type="button"
          className={`w-[10%] pl-2 flex flex-col items-start justify-center gap-y-1 cursor-pointer underline text-primary`}
          onClick={() => {
            setSelectedTag(tag);
            setShowTagDetails(true);
          }}
        >
          View
        </button>
      </div>
    ));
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
    if (tags?.length == 0) {
      return (
        <EmptyList
          message1="No tags to display"
          message2="Tags will be displayed here once available."
        />
      );
    }

    return (
      <div className="mt-[20px] px-[10px]">
        {tags?.map((each: any) => (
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
                  Registration Number
                </h3>
                <div className="flex">
                  <p
                    className={`text-[12px] flex-1 truncate capitalize font-[600] $`}
                  >
                    {each?.registrationNumber}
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
                  setSelectedTag(each);
                  setShowTagDetails(true);
                }}
                className="flex cursor-ponter items-center gap-[10px]"
              >
                <Image width={25} height={25} alt="eye" src="/icons/eye.svg" />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <DashboardLayout title="Tags">
      <Title name="Tags" />
      <div className="mt-5 bg-white rounded-[10px]">
        <div className="hidden max-sm:block">{renderMobileTable()}</div>

        <div className={`mt-2 w-full overflow-x-auto max-sm:hidden`}>
          <div className="bg-table-header py-[14px] px-4 font-onest-medium text-[12px] flex justify-between md:w-full 2xs:max-w-[130%] w-[230%] uppercase">
            <p className="w-[18%] pl-2">created at</p>
            <p className="w-[15%] pl-2">name</p>
            <p className="w-[10%] pl-2">tag number</p>
            <p className="w-[13%] pl-2">registration no.</p>
            <p className="w-[20%] pl-2">address</p>
            <p className="w-[10%] pl-2">status</p>
            <p className="w-[10%] pl-2">action</p>
          </div>
          <div className="">{renderTable()}</div>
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
                pathname: "/sector/tags",
                query,
              });
            }}
          />
        </div>
      </div>
      <TagDetails
        showModal={showTagDetails}
        closeModal={() => setShowTagDetails(false)}
        tag={selectedTag}
      />
    </DashboardLayout>
  );
};

export default AuthenticatedRoute(TagsPage);
