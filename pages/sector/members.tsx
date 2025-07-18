import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { useAuth } from "@/contexts";
import {
  deleteInviteFn,
  getInvitesFn,
  getMembersFn,
  manageMemberFn,
} from "@/services";
import { ListLoader } from "@/components/Loader";
import { EmptyList, FetchError, Pagination } from "@/components";
import { extractError, formatDate, toastMessage } from "@/utils";
import { useCopyToClipboard } from "@/hooks";
import { ConfirmActionModal } from "@/modals";
import { Member } from "@/types";
import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";
import DashboardLayout from "@/layout/DashboardLayout";

const MembersPage = () => {
  const router = useRouter();
  const PARAMS = router.query;
  const { user } = useAuth();
  const [perPage, setPerPage] = useState(5);
  const [itemOffset, setItemOffset] = useState(0);
  const [showConfirmActionModal, setShowConfirmActionModal] = useState(false);
  const [showActionsModal, setShowActionsModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [currentPage, setCurrentPage] = useState(() =>
    PARAMS?.page ? +PARAMS?.page : 1
  );
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["invites", currentPage, perPage],
    queryFn: () =>
      getMembersFn({
        page: currentPage,
        size: perPage,
      }),
    enabled: !!currentPage,
  });

  const members = data?.data?.team;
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
      pathname: "/sector/members",
      query,
    });
  };

  const { mutateAsync, isPending } = useMutation({
    mutationFn: manageMemberFn,
    onSuccess: (data) => {
      toastMessage("success", data?.message);
      refetch();
      setShowConfirmActionModal(false);
      setTimeout(() => {
        setSelectedMember(null);
      }, 500);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const handleSuspendMember = async () => {
    try {
      await mutateAsync({
        userId: selectedMember?.id as string,
        status: selectedMember?.isSuspended ? "ENABLED" : "SUSPENDED",
      });
    } catch (err) {}
  };

  const renderTable = () => {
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
    if (members?.length == 0) {
      return (
        <EmptyList
          message1="No members to display"
          message2="Members will be displayed here once invited."
        />
      );
    }
    return members?.map((member) => (
      <div
        key={member?.id}
        className="py-[14px] border-b border-b-[#00042D0D] px-4 font-onest-medium text-[12px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%] relative"
      >
        <p className="w-[10%] capitalize pl-2">{member?.name}</p>

        <p className="w-[10%] pl-2">{member?.email}</p>
        <p className="w-[14%] pl-2 capitalize">
          {member?.role?.replaceAll("_", " ")}
        </p>
        <p className="w-[10%] pl-2 truncate">{member?.sector?.name}</p>
        <p className="w-[10%] pl-2 truncate">
          {member?.isVerified ? "Yes" : "No"}
        </p>
        <p className="w-[10%] pl-2 truncate">
          {member?.isSuspended ? "Yes" : "No"}
        </p>
        <p className="w-[14%] pl-2 truncate">
          {member?.isSuperAdmin ? "Yes" : "No"}
        </p>

        <button
          type="button"
          onClick={() => {
            setSelectedMember(member);
            setShowConfirmActionModal(true);
          }}
          className={`w-[10%] pl-2 flex flex-col items-start justify-center gap-y-1 cursor-pointer ${
            member?.isSuspended ? "text-success-text" : "text-error-text"
          }`}
        >
          {member?.isSuspended ? "Enable" : "Suspend"}
        </button>
      </div>
    ));
  };
  return (
    <DashboardLayout title="Members">
      <div className="mt-5 bg-white py-5 rounded-[10px]">
        <div className={`mt-2 w-full overflow-x-auto`}>
          <div className="bg-table-header py-[14px] px-4 font-onest-medium text-[12px] flex justify-between md:max-w-[130%] 2xs:max-w-[200%] uppercase">
            <p className="w-[10%] pl-2">name</p>
            <p className="w-[10%] pl-2">email</p>
            <p className="w-[14%] pl-2">role</p>
            <p className="w-[10%] pl-2">sector</p>
            <p className="w-[10%] pl-2">is verified?</p>
            <p className="w-[10%] pl-2">is suspended?</p>
            <p className="w-[14%] pl-2">is super admin?</p>
            <p className="w-[10%] pl-2">actions</p>
          </div>
          <div className="">{renderTable()}</div>
        </div>
        <div className="px-4">
          <Pagination
            isFetching={isFetching}
            itemOffset={itemOffset}
            currentItems={members ?? []}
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
                pathname: "/sector/members",
                query,
              });
            }}
          />
        </div>

        <ConfirmActionModal
          showModal={showConfirmActionModal}
          closeModal={() => setShowConfirmActionModal(false)}
          actionType={
            selectedMember?.isSuspended ? "Enable member" : "Suspend member"
          }
          onConfirm={handleSuspendMember}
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
    </DashboardLayout>
  );
};

export default AuthenticatedRoute(MembersPage);
