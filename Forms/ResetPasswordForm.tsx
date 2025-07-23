import { useAuth } from "@/contexts/AuthContext";
import React, { useEffect } from "react";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { resetPasswordSchema } from "@/utils/validators";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import {
  extractError,
  handleNoAlphabetInput,
  toastMessage,
} from "@/utils/helpers";
import { PasswordField } from "@/components/TextField";
import { Button } from "@/components/Button";
import { resetPasswordFn } from "@/services/queries/auth";

const formSchema = z.object({
  email: z.string("Email is required"),
  password: z
    .string("Password Field cannot be empty")
    .min(1, "Password Field cannot be empty"),
});

type FormData = z.infer<typeof formSchema>;

export const ResetPasswordForm = () => {
  const Router = useRouter();
  const params = useSearchParams();
  const email = params.get("email");
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: {
      code: "",
      password: "",
      confirm_password: "",
    },
    resolver: zodResolver(resetPasswordSchema),
  });

  const values = watch();

  const { isPending, mutateAsync } = useMutation({
    mutationFn: resetPasswordFn,
    onSuccess: (data) => {
      toastMessage("success", data?.message);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const onSubmit = async () => {
    try {
      await mutateAsync({
        otp: values?.code,
        email: `${email}`,
        password: values?.password,
      });
    } catch (error) {}
  };

  useEffect(() => {
    if (user?.role === "opra" && user?.isVerified) {
      Router.push("/dashboard");
    }
    if (user?.role === "sector_controller" && user?.isVerified) {
      Router.push("/sector/members");
    }
  }, [user, Router]);

  return (
    <div className="flex flex-col gap-y-8 mt-14">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-y-8"
      >
        <PasswordField
          {...register("code", {
            onChange: (e) => {
              handleNoAlphabetInput(e);
            },
          })}
          error={errors?.code?.message}
          placeholder="Enter 6-digit code"
          label="OTP Code"
          maxLength={6}
        />
        <PasswordField
          {...register("password")}
          error={errors?.password?.message}
          placeholder="New Password"
          label="New Password"
        />

        <PasswordField
          {...register("confirm_password")}
          error={errors?.confirm_password?.message}
          placeholder="Confirm Password"
          label="Confirm New Password"
        />

        <Button
          type="submit"
          disabled={!isValid || isPending}
          title={`Proceed`}
          loading={isPending}
        />
      </form>
    </div>
  );
};
