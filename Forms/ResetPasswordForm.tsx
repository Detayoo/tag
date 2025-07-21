import { useAuth } from "@/contexts/AuthContext";
import React, { useEffect } from "react";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { loginSchema, resetPasswordSchema } from "@/utils/validators";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import {
  extractError,
  handleNoAlphabetInput,
  toastMessage,
} from "@/utils/helpers";
import { PasswordField, TextField } from "@/components/TextField";
import Link from "next/link";
import { Button } from "@/components/Button";

const formSchema = z.object({
  email: z.string("Email is required"),
  password: z
    .string("Password Field cannot be empty")
    .min(1, "Password Field cannot be empty"),
});

type FormData = z.infer<typeof formSchema>;

export const ResetPasswordForm = () => {
  const Router = useRouter();
  const { setAuthUser, user, setToken } = useAuth();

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

  //   const { isPending, mutateAsync } = useMutation({
  //     mutationFn: loginFn,
  //     onSuccess: (data) => {
  //       if (data?.data?.user?.role !== "admin") {
  //         toastMessage("error", "You are not eligible to view this portal");
  //         return;
  //       }
  //       setAuthUser(data?.data?.user);
  //       setToken(data?.data?.token);
  //       if (data?.data?.user?.isVerified) {
  //         toastMessage("success", "Login successful");
  //         Router.push("/home");
  //       } else Router.push(`/verification?email=${data?.data?.user?.email}`);
  //     },
  //     onError: (error) => {
  //       toastMessage("error", extractError(error));
  //     },
  //   });

  const onSubmit = async () => {
    Router.push("/dashboard");
    //   try {
    //     await mutateAsync({
    //       email: values?.email,
    //       password: values?.password,
    //     });
    //   } catch (error) {}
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
        <Link
          href="/forgot-password"
          className="-mt-6 text-sm underline text-primary ml-auto"
        >
          Forgot Password?
        </Link>

        <Button type="submit" title="Proceed" />
        <button
          type="submit"
          title="Proceed"
          //   disabled={!isValid || isPending}
          //   loading={isPending}
        />
      </form>
    </div>
  );
};
