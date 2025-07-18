import { EmptyList, FetchError } from "@/components/Errors";

import { getTeamFn } from "@/services/queries/team";
import { AdminTeamApiResponse } from "@/types/team";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ListLoader } from "./Loader";
import { extractError, formatDate, toastMessage } from "@/utils";
import { Pagination } from "./Pagination";
import { toast } from "sonner";
import { useAuth } from "@/contexts";
import { ManageTeamFn } from "@/services";

export const Invites = () => {
  const PARAMS = useRouter().query;
  const { user } = useAuth();
  const [perPage, setPerPage] = useState(50);
  const [itemOffset, setItemOffset] = useState(0);
  const [managingId, setManagingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(() =>
    PARAMS?.page ? +PARAMS?.page : 1
  );

  const { data, isFetching, isError, refetch } = useQuery<
    AdminTeamApiResponse,
    Error
  >({
    queryKey: ["adminTeams", currentPage, perPage],
    queryFn: () =>
      getTeamFn({
        page: currentPage,
        size: perPage,
      }),
    enabled: !!currentPage,
  });

  const teamData = data?.data?.rows || [];
  const totalRecords = data?.data?.count ?? 0;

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
    const newOffset = (selected * perPage) % totalRecords;
    setItemOffset(newOffset);
    setCurrentPage(selected + 1);
  };

  const { mutateAsync } = useMutation({
    mutationFn: ManageTeamFn,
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

  const showTransactionTable = () => {
    if (isFetching) {
      return <ListLoader message="Loading please wait..." />;
    }
    if (isError) {
      return (
        <FetchError message="Error fetching teams" refetch={() => refetch()} />
      );
    }
    if (teamData?.length == 0) {
      return (
        <EmptyList
          message1="No teams  to display"
          message2="Teams will be displayed here once invited."
        />
      );
    }
    return teamData?.map((team) => (
      <div
        key={team?.id}
        className="py-[14px] border-b border-b-[#00042D0D] px-4 font-onest-medium text-[13px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%]"
      >
        <p className="w-[20%] pl-2">{formatDate(team?.createdAt)}</p>
        <p className="w-[30%] capitalize pl-2">
          {team?.firstName}
          {"  "} {team?.lastName}
        </p>

        <div className="w-[30%] pl-2 text-[12px]">{team?.email}</div>
        <p className="w-[10%] pl-2 capitalize">
          <span
            className={`${
              team?.isSuspended ? "text-red-600 " : "text-green-600"
            }`}
          >
            {team?.isSuspended ? "inactive" : "active"}
          </span>
        </p>
        <p className="w-[10%] pl-2 ">
          <div>
            {team?.id === user?.id ? (
              "_"
            ) : (
              <div>
                {team?.isSuspended ? (
                  <button
                    onClick={() => handleManaging(team, "ENABLED")}
                    className="underline cursor-pointer text-green-600"
                  >
                    {managingId === team.id ? "Enabling..." : "Enable Admin"}
                  </button>
                ) : (
                  <button
                    onClick={() => handleManaging(team, "SUSPENDED")}
                    className="underline cursor-pointer text-red-600"
                  >
                    {managingId === team.id
                      ? "Suspending..."
                      : "Suspend Admin "}
                  </button>
                )}
              </div>
            )}
          </div>
        </p>
      </div>
    ));
  };
  return (
    <div className="mt-5 bg-white p-5 rounded-[10px]">
      <div className={`mt-2 w-full overflow-x-auto`}>
        <div className="bg-table-header py-[14px] px-4 font-onest-medium text-[12px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%] uppercase">
          <p className="w-[20%] pl-2">date created</p>
          <p className="w-[30%] pl-2"> name</p>
          <p className="w-[30%] pl-2">email</p>
          <p className="w-[10%] pl-2">status</p>
          <p className="w-[10%] pl-2">action</p>
        </div>
        <div className="">{showTransactionTable()}</div>
      </div>
      <div className="px-4">
        <Pagination
          isFetching={isFetching}
          itemOffset={itemOffset}
          currentItems={teamData}
          currentPage={currentPage - 1}
          perPage={perPage}
          pageCount={totalRecords ? Math.ceil(totalRecords / perPage) : 1}
          totalRecords={totalRecords}
          handlePageClick={handlePageClick}
          handlePerPage={(e) => {
            setPerPage(e.target.value);
          }}
        />
      </div>
    </div>
  );
};