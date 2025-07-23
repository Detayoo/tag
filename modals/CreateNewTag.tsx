import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { createTagSchema, extractError, toastMessage } from "@/utils";
import { TextField, SelectField, Button, ModalContainer } from "@/components";
import { SelectItem } from "@/components/ui/select";
import { createTagProfileFn } from "@/services/queries/sectors";

export const CreateNewTag = ({
  showModal,
  closeModal,
  sectorId,
  refetch,
}: {
  showModal: boolean;
  closeModal: () => void;
  refetch: () => void;
  sectorId: string;
}) => {
  const {
    register,
    formState: { errors, isValid },
    watch,
    handleSubmit,
    control,
    reset,
  } = useForm({
    resolver: zodResolver(createTagSchema),
  });
  const values = watch();

  const { isPending, mutateAsync } = useMutation({
    mutationFn: createTagProfileFn,
    onSuccess: () => {
      toastMessage("success", "Created Successfully");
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
        name: values.name,
        category: values.category,
        address: values.address,
        carMake: values.carMake,
        model: values.model,
        registrationNumber: values?.registrationNumber,
        carRegisteredName: values?.carRegisteredName,
        tagNumber: values?.tagNumber,
        sectorId,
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
            <p className="text-lg font-[600]">Add New Tag</p>
            <p className="text-sm">Add a single tag</p>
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
            label="Name"
            {...register("name")}
            error={errors?.name?.message as string}
            placeholder="Enter name"
          />
          <TextField
            label="Address"
            {...register("address")}
            error={errors?.address?.message as string}
            placeholder="Enter address"
          />
          <TextField
            label="Car Make"
            {...register("carMake")}
            error={errors?.carMake?.message as string}
            placeholder="Enter car make"
          />

          <TextField
            label="Model"
            {...register("model")}
            error={errors?.model?.message as string}
            placeholder="Enter car make"
          />

          <TextField
            label="Registration Number"
            {...register("registrationNumber")}
            error={errors?.registrationNumber?.message as string}
            placeholder="Enter Registration Number"
          />

          <TextField
            label="Car Registered Name"
            {...register("carRegisteredName")}
            error={errors?.carRegisteredName?.message as string}
            placeholder="Enter Car Registered Name"
          />

          <TextField
            label="Tag Number"
            {...register("tagNumber")}
            error={errors?.tagNumber?.message as string}
            placeholder="Enter Tag Number"
          />

          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Category"
                error={errors?.category?.message as string}
                placeholder="Select category"
                value={field.value}
                onChange={field.onChange}
              >
                <SelectItem value="non-residential">Non Residential</SelectItem>
                <SelectItem value="residential">Residential</SelectItem>
              </SelectField>
            )}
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
