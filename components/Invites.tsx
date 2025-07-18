import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { toast } from "sonner";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { useAuth } from "@/contexts";
import { getInvitesFn, manageMemberFn } from "@/services";
import { ListLoader } from "./Loader";
import { EmptyList, FetchError } from "./Errors";
import { Pagination } from "./Pagination";
import { extractError, formatDate, toastMessage } from "@/utils";
import { useCopyToClipboard } from "@/hooks";

export const Invites = () => {
  const router = useRouter();
  const PARAMS = router.query;
  const { user } = useAuth();
  const [perPage, setPerPage] = useState(5);
  const [itemOffset, setItemOffset] = useState(0);
  const [managingId, setManagingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(() =>
    PARAMS?.page ? +PARAMS?.page : 1
  );
  const copy = useCopyToClipboard();
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["invites", currentPage, perPage],
    queryFn: () =>
      getInvitesFn({
        page: currentPage,
        size: perPage,
      }),
    enabled: !!currentPage,
  });

  const invites = data?.data?.invites || [];
  const totalRecords = data?.data?.totalRecords ?? 0;

  console.log(user);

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
      pathname: "/invites",
      query,
    });
  };

  const { mutateAsync } = useMutation({
    mutationFn: manageMemberFn,
    onSuccess: (data) => {
      toast.success(data.message);
      setManagingId(null);
      refetch();
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
      setManagingId(null);
    },
  });

  const handleManaging = async (team: any, status: "SUSPENDED" | "ENABLED") => {
    setManagingId(team?.id);
    try {
      await mutateAsync({
        userId: team?.id,
        status: status,
      });
    } catch (err) {}
  };

  const renderTable = () => {
    if (isFetching) {
      return <ListLoader message="Loading please wait..." />;
    }
    if (isError) {
      return (
        <FetchError message="Error fetching teams" refetch={() => refetch()} />
      );
    }
    if (invites?.length == 0) {
      return (
        <EmptyList
          message1="No teams  to display"
          message2="Teams will be displayed here once invited."
        />
      );
    }
    return invites?.map((invite) => (
      <div
        key={invite?.id}
        className="py-[14px] border-b border-b-[#00042D0D] px-4 font-onest-medium text-[13px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%]"
      >
        <p className="w-[20%] pl-2">{formatDate(invite?.createdAt)}</p>
        <p className="w-[20%] capitalize pl-2">
          {invite?.firstName}
          {"  "} {invite?.lastName}
        </p>

        <p className="w-[20%] pl-2 text-[12px]">{invite?.email}</p>
        <p className="w-[10%] pl-2 text-[12px]">{invite?.roleAssigned}</p>
        <div className="w-[20%] pl-2 text-[12px] flex items-center gap-x-2 ">
          <p>{invite?.reference}</p>
          <Image
            onClick={() => {
              copy(invite?.reference);
              toastMessage("success", "Reference copied to clipboard");
            }}
            src="/icons/copy.svg"
            alt="copy"
            width={16}
            height={16}
            className="cursor-pointer"
          />
        </div>
      </div>
    ));
  };
  return (
    <div className="mt-5 bg-white p-5 rounded-[10px]">
      <div className={`mt-2 w-full overflow-x-auto`}>
        <div className="bg-table-header py-[14px] px-4 font-onest-medium text-[12px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%] uppercase">
          <p className="w-[20%] pl-2">date created</p>
          <p className="w-[20%] pl-2">name</p>
          <p className="w-[20%] pl-2">email</p>
          <p className="w-[10%] pl-2">role assigned</p>
          <p className="w-[20%] pl-2">reference</p>
        </div>
        <div className="">{renderTable()}</div>
      </div>
      <div className="px-4">
        <Pagination
          isFetching={isFetching}
          itemOffset={itemOffset}
          currentItems={invites ?? []}
          currentPage={currentPage - 1}
          perPage={perPage}
          pageCount={totalRecords ? Math.ceil(totalRecords / perPage) : 1}
          totalRecords={totalRecords ?? 0}
          handlePageClick={handlePageClick}
          handlePerPage={(e: any) => {
            const query: any = { page: 1 };
            if (PARAMS?.status) query.status = PARAMS?.status;
            if (PARAMS?.isActive) query.isActive = PARAMS?.isActive;
            setPerPage(e.target.value);
            setCurrentPage(1);
            router.push({
              pathname: "/invites",
              query,
            });
          }}
        />
      </div>
    </div>
  );
};
