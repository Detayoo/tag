import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import Router from "next/router";

import { changePasswordSchema } from "@/utils/validators";
import { Button } from "@/components/Button";
import { PasswordField } from "@/components/TextField";
import { changePasswordFn } from "@/services/queries/settings";
import { extractError, toastMessage } from "@/utils";

export const ChangePasswordTab = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
  });

  const { mutateAsync: changePassword, isPending } = useMutation({
    mutationFn: changePasswordFn,
    onSuccess: (data) => {
      toastMessage("success", `${data?.message}, please login again`);
      reset();
      Router.replace("/login");
      setTimeout(() => {
        localStorage.clear();
      }, 500);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const onSubmit = async (data: z.infer<typeof changePasswordSchema>) => {
    try {
      await changePassword({
        oldPassword: data.oldPassword,
        password: data.password,
      });
    } catch (error) {}
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full xs:max-w-md space-y-7"
    >
      <p className="text-[18px] mb-10">Change Password</p>
      <PasswordField
        label="Old Password"
        {...register("oldPassword")}
        error={errors?.oldPassword?.message}
        placeholder="Enter old password"
        isRequired
        autoComplete="current-password"
      />
      <PasswordField
        label="New Password"
        {...register("newPassword")}
        error={errors?.newPassword?.message}
        placeholder="Enter new password"
        isRequired
      />
      <PasswordField
        label="Confirm Password"
        {...register("password")}
        error={errors?.password?.message}
        placeholder="Confirm password"
        isRequired
      />
      <Button
        type="submit"
        title="Save Changes"
        className="!w-[170px]"
        disabled={!isValid || isPending}
        loading={isPending}
      />
    </form>
  );
};
