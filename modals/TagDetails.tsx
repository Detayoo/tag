import { FetchError, ModalContainer } from "@/components";
import { BigLoader } from "@/components/Loader";
import { getSectorDetailFn } from "@/services/queries/sectors";
import { useQueries } from "@tanstack/react-query";
import { format } from "date-fns";
import Image from "next/image";
import React from "react";

export const TagDetails = ({
  showModal,
  closeModal,
  tagNumber,
  registrationNumber,
}: {
  showModal: boolean;
  closeModal: () => void;
  tagNumber: string;
  registrationNumber: any;
}) => {
  const [sectorDetails] = useQueries({
    queries: [
      {
        queryFn: () =>
          getSectorDetailFn({
            tagNumber,
            registrationNumber,
          }),
        queryKey: ["details"],
        enabled: !!showModal,
      },
    ],
  });

  const info = sectorDetails?.data?.data;

  const renderBody = () => {
    if (sectorDetails?.isFetching) {
      return <BigLoader />;
    }

    if (sectorDetails?.isError) {
      return (
        <FetchError
          refetch={() => sectorDetails?.refetch()}
          message="Error Fetching Sector"
        />
      );
    }

    return (
      <div className="p-[20px]">
        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Name</p>
          <p className="text-[14px] font-medium">{info?.name || "_"}</p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Car Make</p>
          <p className="text-[14px] font-medium">{info?.carMake || "_"}</p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Car Model</p>
          <p className="text-[14px] font-medium">{info?.model || "_"}</p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Car Registered Name</p>
          <p className="text-[14px] font-medium">
            {info?.carRegisteredName || "_"}
          </p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Registration Number</p>
          <p className="text-[14px] font-medium">
            {info?.registrationNumber || "_"}
          </p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Category</p>
          <p className="text-[14px] capitalize font-medium">
            {info?.category ? info?.category.replace(/-/g, " ") : "_"}
          </p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Type</p>
          <p className="text-[14px] capitalize font-medium">
            {info?.type ? info?.type.replace(/-/g, " ") : "_"}
          </p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Tag Number</p>
          <p className="text-[14px] font-medium">{info?.tagNumber || "_"}</p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Address</p>
          <p className="text-[14px] font-medium">{info?.address || "_"}</p>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D]  text-[14px]">Status</p>
          <div className="flex gap-[10px] items-center">
            <p
              className={`  ${
                info?.status === "paid" ? "bg-[#00A144]" : "bg-[#C60707]"
              } py-2 px-4 capitalize text-white rounded`}
            >
              {info?.status || "_"}
            </p>
          </div>
        </div>

        <div className="flex justify-between mb-7 pb-4 border-b border-b-faint-gray">
          <p className="text-[#6D6D6D] text-[14px]">Next Renewal Due</p>
          <div className=" flex flex-col gap-y-[11px] text-right">
            <p className="font-semibold">
              {info?.nextRenewalDue
                ? format(info?.nextRenewalDue || "", "dd-MM-yyyy")
                : "-"}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <ModalContainer showModal={showModal} closeModal={closeModal}>
      <div
        className={`absolute z-[100] w-[30rem] h-[100dvh] top-0 bg-white flex flex-col pt-[30px] ${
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
