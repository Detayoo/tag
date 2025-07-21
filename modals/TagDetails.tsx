import { ModalContainer } from "@/components";
import { BigLoader } from "@/components/Loader";
import Image from "next/image";
import React from "react";

export const TagDetails = ({
  showModal,
  closeModal,
}: {
  showModal: boolean;
  closeModal: () => void;
}) => {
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

        {/* {isFetching ? <BigLoader /> : renderBody()} */}
      </div>
    </ModalContainer>
  );
};
