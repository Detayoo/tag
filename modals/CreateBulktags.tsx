import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { createBulkTagSchema, extractError, toastMessage } from "@/utils";
import { Button, ModalContainer } from "@/components";
import { createBulkTagFn } from "@/services/queries/sectors";
import { useRouter } from "next/router";

export const CreateNewBulkTags = ({
  showModal,
  closeModal,
  sectorId,
}: {
  showModal: boolean;
  closeModal: () => void;
  sectorId: string;
}) => {
  const Router = useRouter();
  const {
    register,
    formState: { errors, isValid },
    watch,
    handleSubmit,
    reset,
  } = useForm({
    resolver: zodResolver(createBulkTagSchema),
  });

  const file = watch("sheets")?.[0];

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createBulkTagFn,
    onSuccess: (data) => {
      toastMessage("success", "Tag Upload Successful");
      reset();
      Router.push(`/dashboard/parse/${data?.data[0]?.batchReference}`);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const onSubmit = async (data: { sheets: FileList }) => {
    try {
      const formData = new FormData();
      formData.append("sheet", data.sheets[0]);
      formData.append("sectorId", sectorId);

      await mutateAsync(formData);
    } catch (err) {}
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
            <p className="text-lg font-[600]">Add Bulk Tags</p>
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
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
          <input
            id="upload"
            type="file"
            className="w-0 h-0"
            {...register("sheets")}
            accept=".csv"
          />

          <p className="">Upload Tags</p>

          <label
            htmlFor="upload"
            className="bg-table-header flex my-[15px] justify-center gap-[10px] border border-dashed cursor-pointer border-[#0D1430] px-[15px] py-[13px] rounded-[5px]"
          >
            <Image
              width={24}
              height={24}
              alt="upload"
              src="/icons/upload.svg"
            />
            <p className="text-[14px] truncate max-w-[65%] text-[#0D1430]">
              {file ? file.name : "Upload Tags(CSV)"}
            </p>
          </label>

          {errors.sheets && (
            <p className="text-red-500 mb-[15px]">
              {errors.sheets.message as string}
            </p>
          )}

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
