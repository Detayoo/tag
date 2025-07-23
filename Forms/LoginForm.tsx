import { useAuth } from "@/contexts/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import z from "zod";

import { loginSchema } from "@/utils/validators";
import { extractError, toastMessage } from "@/utils/helpers";
import { PasswordField, TextField } from "@/components/TextField";
import { Button } from "@/components/Button";
import { loginFn } from "@/services/queries/auth";

const formSchema = z.object({
  email: z.string("Email is required"),
  password: z
    .string("Password Field cannot be empty")
    .min(1, "Password Field cannot be empty"),
});

export const LoginForm = () => {
  const Router = useRouter();
  const { setAuthUser, user, setToken } = useAuth();

  const {
    register,
    formState: { errors, isValid },
    watch,
    handleSubmit,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const values = watch();

  const { isPending, mutateAsync } = useMutation({
    mutationFn: loginFn,
    onSuccess: (data) => {
      if (!data?.data?.user?.isVerified) {
        toastMessage("error", "You are not verified yet");
        return;
      }
      setToken(data?.data?.token);
      setAuthUser(data?.data?.user);

      if (
        data?.data?.user?.role === "sector_controller" &&
        data?.data?.user?.isVerified
      ) {
        Router.push("/sector/members");
        return;
      }

      if (data?.data?.user?.role === "opra") {
        Router.push("/dashboard");
      }
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const onSubmit = async () => {
    try {
      await mutateAsync({
        email: values?.email,
        password: values?.password,
      });
    } catch (error) {}
  };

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
        <PasswordField
          label="Password"
          {...register("password")}
          error={errors?.password?.message}
          placeholder="Enter your password"
        />
        <Link
          href="/forgot-password"
          className="-mt-6 text-sm underline text-primary ml-auto"
        >
          Forgot Password?
        </Link>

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
