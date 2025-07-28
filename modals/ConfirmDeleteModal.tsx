import React from "react";

import { ModalContainer, Button } from "@/components";

export const ConfirmDeleteModal = ({
  showModal,
  closeModal,

  onConfirm,
  isLoading,
}: {
  showModal: boolean;
  closeModal: () => void;

  onConfirm: any;
  isLoading: boolean;
}) => {
  return (
    <ModalContainer showModal={showModal} closeModal={closeModal}>
      <div
        className={`w-[24rem] py-10 bg-white rounded-[7px] fast_animation relative z-[100] ${
          showModal ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="w-full pb-3 px-6 flex justify-center items-center">
          <p className="text-[20px] font-geist-semibold capitalize">
            Delete Tag
          </p>
        </div>
        <div className="w-full px-6 mt-3 flex flex-col gap-y-6">
          <p className="text-center text-sm">
            Are you sure you want to Delete this Tag?
          </p>
          <div className="flex justify-between gap-x-4 mt-1">
            <Button
              type="button"
              title="Cancel"
              className="!bg-[#EEE] !text-default-black"
              onClick={closeModal}
            />
            <Button
              type="button"
              title="Yes, I'm sure"
              className={`bg-error-text text-white`}
              onClick={onConfirm}
              loading={isLoading}
              disabled={isLoading}
            />
          </div>
        </div>
      </div>
    </ModalContainer>
  );
};
