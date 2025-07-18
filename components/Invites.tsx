import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { useAuth } from "@/contexts";
import { deleteInviteFn, getInvitesFn } from "@/services";
import { ListLoader } from "./Loader";
import { EmptyList, FetchError } from "./Errors";
import { Pagination } from "./Pagination";
import { extractError, formatDate, toastMessage } from "@/utils";
import { useCopyToClipboard } from "@/hooks";
import { ConfirmActionModal } from "@/modals";
import { Invite } from "@/types";

export const Invites = () => {
  const router = useRouter();
  const PARAMS = router.query;
  const { user } = useAuth();
  const [perPage, setPerPage] = useState(5);
  const [itemOffset, setItemOffset] = useState(0);
  const [showConfirmActionModal, setShowConfirmActionModal] = useState(false);
  const [showActionsModal, setShowActionsModal] = useState(false);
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
        className="py-[14px] border-b border-b-[#00042D0D] px-4 font-onest-medium text-[12px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%] relative"
      >
        <p className="w-[20%] pl-2">{formatDate(invite?.createdAt)}</p>
        <p className="w-[15%] capitalize pl-2">
          {invite?.firstName}
          {"  "} {invite?.lastName}
        </p>

        <p className="w-[15%] pl-2">{invite?.email}</p>
        <p className="w-[15%] pl-2 capitalize">
          {invite?.roleAssigned?.replaceAll("_", " ")}
        </p>
        <div className="w-[10%] pl-2 flex items-center gap-x-2 ">
          <p className="max-w-[90%] truncate">{invite?.reference}</p>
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
        <button
          type="button"
          onClick={() => {
            setSelectedInvite(invite);
            setShowConfirmActionModal(true);
          }}
          className="w-[10%] text-error-text pl-2 flex flex-col items-start justify-center gap-y-1 cursor-pointer"
        >
          Cancel invite
        </button>
      </div>
    ));
  };
  return (
    <div className="mt-5 bg-white py-5 rounded-[10px]">
      <div className={`mt-2 w-full overflow-x-auto`}>
        <div className="bg-table-header py-[14px] px-4 font-onest-medium text-[12px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%] uppercase">
          <p className="w-[20%] pl-2">date created</p>
          <p className="w-[15%] pl-2">name</p>
          <p className="w-[15%] pl-2">email</p>
          <p className="w-[15%] pl-2">role</p>
          <p className="w-[10%] pl-2">reference</p>
          <p className="w-[10%] pl-2">actions</p>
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

      {showActionsModal && (
        <button
          type="button"
          onClick={() => setShowActionsModal(false)}
          className="fixed h-screen w-full bg-black/50 fast_animation z-[99] top-0 left-0"
        />
      )}
    </div>
  );
};
