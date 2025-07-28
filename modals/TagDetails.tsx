import { ReactNode } from "react";
import Image from "next/image";
import { format } from "date-fns";

import { ModalContainer } from "@/components/ModalContainer";
import { SectorTag } from "@/types";
import { formatDate } from "@/utils";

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

export const TagDetails = ({
  showModal,
  closeModal,
  tag,
}: {
  showModal: boolean;
  closeModal: () => void;
  tag: SectorTag | null;
}) => {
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
        className={`absolute z-[100] w-[30rem] max-2xs:w-[90%] h-[100vh] max-sm:h-full top-0 bg-white flex flex-col pt-[30px] ${
          showModal ? "right-0" : "right-[-30rem]"
        } fast_animation overflow-y-auto`}
      >
        <div className="px-6 pb-7 border-b border-b-[#EBEBEB] flex justify-between items-center">
          <p className="text-[20px] 2xs:text-base font-onest-medium">
            Tag Details
          </p>
          <Image
            onClick={closeModal}
            src="/icons/close-modal.svg"
            width={20}
            height={20}
            alt=""
            className="cursor-pointer"
          />
        </div>

        {renderBody()}
      </div>
    </ModalContainer>
  );
};
