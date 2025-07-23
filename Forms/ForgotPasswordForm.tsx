import { useAuth } from "@/contexts/AuthContext";
import React, { useEffect } from "react";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { forgotPasswordSchema } from "@/utils/validators";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { extractError, toastMessage } from "@/utils/helpers";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/Button";
import { forgotPasswordFn } from "@/services/queries/auth";

const formSchema = z.object({
  email: z.string("Email is required"),
  password: z
    .string("Password Field cannot be empty")
    .min(1, "Password Field cannot be empty"),
});

type FormData = z.infer<typeof formSchema>;

export const ForgotPasswordForm = () => {
  const Router = useRouter();
  const { user } = useAuth();

  const {
    register,
    formState: { errors, isValid },
    watch,
    handleSubmit,
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const values = watch();

  const { isPending, mutateAsync } = useMutation({
    mutationFn: forgotPasswordFn,
    onSuccess: (data) => {
      toastMessage("success", data?.message);
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const onSubmit = async () => {
    try {
      await mutateAsync({ email: values?.email });
      Router.push(`/reset-password?email=${values?.email}`);
    } catch (error) {
      toastMessage("error", extractError(error));
    }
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
        <TextField
          label="Email address"
          {...register("email")}
          error={errors?.email?.message}
          placeholder="Enter your email address"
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
