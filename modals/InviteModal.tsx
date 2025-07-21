import { useRef } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { extractError, handleScrollToTop, inviteSchema, toastMessage } from "@/utils";
import { TextField, SelectField, Button, ModalContainer } from "@/components";
import { createInviteFn, getAllSectorsFn } from "@/services";
import { SelectItem } from "@/components/ui/select";

export const InviteModal = ({
  showModal,
  closeModal,
}: {
  showModal: boolean;
  closeModal: () => void;
}) => {
  const {
    register,
    formState: { errors, isValid },
    watch,
    handleSubmit,
    control,
    reset,
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      role: "",
      sectorId: "",
    },
    resolver: zodResolver(inviteSchema),
  });
  const values = watch();
  const queryClient = useQueryClient();
  const modalRef = useRef<HTMLDivElement>(null);
  const { data: sectors } = useQuery({
    queryKey: ["sectors"],
    queryFn: getAllSectorsFn,
  });

  const { isPending, mutateAsync } = useMutation({
    mutationFn: createInviteFn,
    onSuccess: (data) => {
      reset();
      toastMessage("success", data?.message);
      queryClient.invalidateQueries({ queryKey: ["invites"] });
      closeModal();
      handleScrollToTop(modalRef);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const onSubmit = async () => {
    try {
      await mutateAsync({
        email: values.email,
        role: values.role,
        firstName: values.firstName,
        lastName: values.lastName,
        sectorId: values.sectorId,
      });
    } catch (error) {}
  };

  return (
    <ModalContainer showModal={showModal} closeModal={closeModal}>
      <div
        ref={modalRef}
        className={`relative bg-grey z-[99] w-[30rem] max-h-[90vh] flex flex-col py-6 px-6 rounded-[5px] overflow-y-auto ${
          showModal ? "mt-0" : "mt-[5rem]"
        } fast_animation`}
      >
        <div className="flex justify-between items-center pb-5 border-b border-b-[#ccc]">
          <div className="flex flex-col gap-y-1">
            <p className="text-lg font-[600]">Invite User</p>
            <p className="text-sm">Invite a new user to the platform.</p>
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
            label="First Name"
            {...register("firstName")}
            error={errors?.firstName?.message as string}
            placeholder="Enter first name"
          />
          <TextField
            label="Last Name"
            {...register("lastName")}
            error={errors?.lastName?.message as string}
            placeholder="Enter last name"
          />
          <TextField
            label="Email Address"
            {...register("email")}
            error={errors?.email?.message as string}
            placeholder="Enter email"
          />
          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Role"
                error={errors?.role?.message as string}
                placeholder="Select role"
                value={field.value}
                onChange={field.onChange}
              >
                <SelectItem value="opra">Opra</SelectItem>
                <SelectItem value="sector_controller">
                  Sector Controller
                </SelectItem>
              </SelectField>
            )}
          />

          <Controller
            name="sectorId"
            control={control}
            render={({ field }) => (
              <SelectField
                disabled
                label="Sector"
                error={errors?.sectorId?.message as string}
                placeholder="Select sector"
                value={field.value}
                onChange={field.onChange}
              >
                {sectors?.data?.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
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
