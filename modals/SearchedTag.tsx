import Image from "next/image";
import { ModalContainer } from "@/components";
import { useQueries } from "@tanstack/react-query";
import { getSectorDetailFn } from "@/services/queries/sectors";
import { ReactNode } from "react";
import { formatDate } from "@/utils";
import { format } from "date-fns";
import { BigLoader } from "@/components/Loader";

const ListItem = ({
  name,
  value,
  valueClassName,
}: {
  name: string;
  value: string | ReactNode;
  valueClassName?: string;
}) => {
  return (
    <div className="border-b border-b-[#EBEBEB] py-4 flex justify-between items-start">
      <p className="text-sm max-w-[30%]">{name}</p>
      <p
        className={`flex flex-col items-end gap-y-3 text-sm font-onest-medium max-w-[60%] ${valueClassName}`}
      >
        {value}
      </p>
    </div>
  );
};

export const SearchedTag = ({
  showModal,
  closeModal,
  tagNumber,
  registrationNumber,
}: {
  showModal: boolean;
  closeModal: () => void;
  tagNumber: string;
  registrationNumber: string;
}) => {
  const [tagDetails] = useQueries({
    queries: [
      {
        queryKey: ["tag Details"],
        queryFn: () =>
          getSectorDetailFn({
            tagNumber,
            registrationNumber,
          }),

        enabled: !!tagNumber && !!registrationNumber,
      },
    ],
  });

  const tag = tagDetails?.data?.data;

  const renderBody = () => {
    return (
      <div className="overflow-y-auto flex-1 px-6 py-6">
        <div className="border-b border-b-[#eeeeee] py-4 flex justify-between items-center">
          <p className="text-sm">Status</p>

          <div
            className={`px-[25px] py-[7px] text-white capitalize rounded-[5px] ${
              tag?.status === "unpaid" ? "bg-red-700" : "bg-green-700"
            } `}
          >
            {tag?.status?.toLowerCase()}
          </div>
        </div>
        <div className="border-b border-b-[#EEEEEE] py-4 flex justify-between items-start">
          <p className="text-sm">Date and Time</p>
          <div className="flex flex-col items-end gap-y-3 text-sm font-onest-medium">
            <span>
              {tag?.createdAt
                ? format(new Date(tag?.createdAt), "do MMMM yyyy")
                : "N/A"}
            </span>
            <span className="">
              {tag?.createdAt ? format(new Date(tag?.createdAt), "p") : ""}
            </span>
          </div>
        </div>

        <ListItem name="Name" value={tag?.name ?? "-"} />

        <ListItem name="Tag Number" value={tag?.tagNumber ?? "-"} />

        <ListItem
          name="Registration Number"
          value={tag?.registrationNumber ?? "-"}
        />

        <ListItem name="Address" value={tag?.address ?? "-"} />

        <ListItem
          name="Car Make"
          value={tag?.carMake}
          valueClassName="text-right capitalize"
        />

        <ListItem
          name="Car Registered Name"
          value={tag?.carRegisteredName ?? "-"}
        />

        <ListItem name="Car Model" value={tag?.model ?? "-"} />

        <ListItem
          name="Category"
          value={tag?.category?.replaceAll("-", " ") ?? "-"}
          valueClassName="text-right capitalize"
        />

        <ListItem
          name="Type"
          value={tag?.type?.replaceAll("-", " ") ?? "-"}
          valueClassName="text-right capitalize"
        />

        <ListItem name="Address" value={tag?.address ?? "-"} />

        <ListItem
          name="Renewal Date"
          value={tag?.nextRenewalDue ? formatDate(tag?.nextRenewalDue) : "-"}
        />
      </div>
    );
  };

  return (
    <ModalContainer showModal={showModal} closeModal={closeModal}>
      <div
        className={`relative bg-grey z-[99] w-[35rem] max-h-[90vh] flex flex-col py-6 px-6 rounded-[5px] overflow-y-auto ${
          showModal ? "mt-0" : "mt-[5rem]"
        } fast_animation`}
      >
        <div className="flex justify-between items-center pb-5 border-b border-b-[#ccc]">
          <div className="flex flex-col gap-y-1">
            <p className="text-lg font-[600]">Tag Details</p>
          </div>
          <Image
            src="/icons/close-modal.svg"
            alt=""
            width={24}
            height={24}
            onClick={closeModal}
            className="cursor-pointer"
          />
        </div>
        {tagDetails?.isFetching ? <BigLoader /> : <div>{renderBody()}</div>}
      </div>
    </ModalContainer>
  );
};
