import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { deleteInviteFn, getInvitesFn } from "@/services";
import { ListLoader } from "./Loader";
import { EmptyList, FetchError } from "./Errors";
import { Pagination } from "./Pagination";
import { extractError, toastMessage } from "@/utils";
import { useCopyToClipboard } from "@/hooks";
import { ConfirmActionModal } from "@/modals";
import { Invite } from "@/types";

export const Invites = () => {
  const router = useRouter();
  const PARAMS = router.query;
  const [perPage, setPerPage] = useState(50);
  const [itemOffset, setItemOffset] = useState(0);
  const [showConfirmActionModal, setShowConfirmActionModal] = useState(false);
  const [selectedInvite, setSelectedInvite] = useState<Invite | null>(null);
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

  const invites = data?.data?.invites;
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
      pathname: "/team",
      query,
    });
  };

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteInviteFn,
    onSuccess: (data) => {
      toastMessage("success", data?.message);
      setSelectedInvite(null);
      refetch();
      setShowConfirmActionModal(false);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const handleCancelInvite = async () => {
    try {
      await mutateAsync(selectedInvite?.reference as string);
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
        className="py-[14px] border-b border-b-[#00042D0D] px-4 font-onest-medium text-[12px] flex justify-between max-md:w-[125%] max-sm:w-[135%] max-2xs:w-[200%]"
      >
        <p className="w-[25%] capitalize pl-2">
          {invite?.firstName}
          {"  "} {invite?.lastName}
        </p>

        <p className="w-[25%] pl-2">{invite?.email}</p>
        <p className="w-[15%] pl-2 capitalize">
          {invite?.roleAssigned?.replaceAll("_", " ")}
        </p>
        <div className="w-[20%] pl-2 flex items-center gap-x-2 ">
          <p className="max-w-[90%] truncate">{invite?.reference}</p>
          <Image
            onClick={() => {
              copy(invite?.reference);
              toastMessage("success", "Reference copied to clipboard");
            }}
            src="/icons/copy.svg"
            alt="copy"
            width={10}
            height={10}
            className="cursor-pointer"
          />
        </div>
        <div className="w-[15%]"></div>
      </div>
    ));
  };

  const renderMobileTable = () => {
    if (isFetching) {
      return <ListLoader message="Loading please wait..." />;
    }
    if (isError) {
      return (
        <FetchError
          message="Error fetching members"
          refetch={() => refetch()}
        />
      );
    }
    if (invites?.length == 0) {
      return (
        <EmptyList
          message1="No members to display"
          message2="Members will be displayed here once invited."
        />
      );
    }

    return (
      <div className="mt-[20px] px-[10px]">
        {invites?.map((each: any) => (
          <div
            key={each?.id}
            className="relative mb-[0] w-full flex justify-between gap-[8px] border-b border-border py-[10px]"
          >
            <div className="flex-1">
              <div className="flex items-center gap-[10px]">
                <h3 className="text-[14px] font-[600] opacity-70">Name:</h3>
                <div className="flex">
                  <Image
                    width={15}
                    height={15}
                    alt="image"
                    src="/icons/nav/tags.svg"
                    className=""
                  />

                  <p className="text-[14px] capitalize flex-1 truncate">
                    {each?.firstName || ""} {each?.lastName || ""}
                  </p>
                </div>
              </div>

              <div className="flex mt-[5px] items-center gap-[10px]">
                <h3 className="text-[12px] opacity-60 font-[600]">Role:</h3>
                <div className="flex">
                  <p
                    className={`text-[13px] font-[600] flex-1 truncate capitalize  `}
                  >
                    {each?.roleAssigned?.replaceAll("_", " ")}
                  </p>
                </div>
              </div>
            </div>

            <div className="">
              <button
                key={each?.id}
                type="button"
                onClick={() => {
                  setSelectedInvite(each);
                  setShowConfirmActionModal(true);
                }}
                className={`w-full py-[14px] text-error-text font-[600] px-4 font-onest-medium text-center text-[12px] bg-white cursor-pointer `}
              >
                Cancel invite
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="mt-5 bg-white rounded-[10px]">
      <div className="hidden max-2xs:block">{renderMobileTable()}</div>

      <div className="relative max-2xs:hidden">
        <div className="absolute right-0 top-0 w-[15%] max-2xs:w-[30%] z-1">
          <div className="py-[14px] h-full bg-[#0D1430] text-white text-center max-md:shadow-md font-onest-medium font-[600] text-[12px]">
            ACTIONS
          </div>
          <div>
            {invites?.map((invite) => (
              <button
                key={invite?.id}
                type="button"
                onClick={() => {
                  setSelectedInvite(invite);
                  setShowConfirmActionModal(true);
                }}
                className={`w-full py-[14px] border-b border-b-[#00042D0D] text-error-text font-[600] max-md:shadow-md px-4 font-onest-medium text-center text-[12px] bg-white cursor-pointer `}
              >
                Cancel invite
              </button>
            ))}
          </div>
        </div>
        <div className={`mt-2 w-full overflow-x-auto`}>
          <div className="bg-[#0D1430] text-white relative py-[14px] font-[600] px-4 font-onest-medium text-[12px] flex max-md:w-[125%] max-sm:w-[135%] max-2xs:w-[200%] uppercase">
            <p className="w-[25%] pl-2">name</p>
            <p className="w-[25%] pl-2">email</p>
            <p className="w-[15%] pl-2">role</p>
            <p className="w-[20%] pl-2">reference</p>
            <p className="w-[15%] pl-2"></p>
          </div>
          {renderTable()}
        </div>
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
              pathname: "/team",
              query,
            });
          }}
        />
      </div>

      <ConfirmActionModal
        showModal={showConfirmActionModal}
        closeModal={() => setShowConfirmActionModal(false)}
        actionType={"Cancel invite"}
        onConfirm={handleCancelInvite}
        isLoading={isPending}
      />
    </div>
  );
};
