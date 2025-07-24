import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { createFeeSchema, extractError, toastMessage } from "@/utils";
import { TextField, Button, ModalContainer } from "@/components";
import { changeFeeFn } from "@/services/queries/payments";

export const ChangeFeeModal = ({
  showModal,
  closeModal,
  type,
  refetch,
}: {
  showModal: boolean;
  closeModal: () => void;
  refetch: () => void;
  type: string;
}) => {
  const {
    register,
    formState: { errors, isValid },
    watch,
    handleSubmit,

    reset,
  } = useForm({
    resolver: zodResolver(createFeeSchema),
  });
  const values = watch();

  const { isPending, mutateAsync } = useMutation({
    mutationFn: changeFeeFn,
    onSuccess: () => {
      toastMessage("success", "Fee Changed Successfully");
      reset();
      refetch();
      closeModal();
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const onSubmit = async () => {
    try {
      await mutateAsync({
        type: type,
        description: values.description,
        amount: values.amount,
      });
    } catch (error) {}
  };

  return (
    <ModalContainer showModal={showModal} closeModal={closeModal}>
      <div
        className={`relative bg-grey z-[99] w-[30rem] max-h-[90vh] flex flex-col py-6 px-6 rounded-[5px] overflow-y-auto ${
          showModal ? "mt-0" : "mt-[5rem]"
        } fast_animation`}
      >
        <div className="flex justify-between items-center pb-5 border-b border-b-[#ccc]">
          <div className="flex flex-col gap-y-1">
            <p className="text-lg font-[600]">Change Fee</p>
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
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col gap-y-8 mt-7"
        >
          <TextField
            label="Amount"
            {...register("amount")}
            error={errors?.amount?.message as string}
            placeholder="Enter description"
          />

          <TextField
            label="Description"
            {...register("description")}
            error={errors?.description?.message as string}
            placeholder="Enter description"
          />

          <Button
            title="Submit"
            type="submit"
            disabled={!isValid || isPending}
            loading={isPending}
          />
        </form>
      </div>
    </ModalContainer>
  );
};
