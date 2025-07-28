import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button, FetchError, PasswordField, TextField } from "@/components";
import { BigLoader } from "@/components/Loader";
import { Title } from "@/components/Title";
import { OnboardingLayout } from "@/layout";
import { acceptInviteFn, getSingleInviteFn } from "@/services";
import { acceptInviteSchema, extractError, toastMessage } from "@/utils";

const InvitationAcceptancePage = () => {
  const router = useRouter();
  const reference = router.query.reference as string;

  const { data, isFetching, isError, refetch, error } = useQuery({
    queryKey: ["invite", reference],
    queryFn: () => getSingleInviteFn(reference),
    enabled: !!reference,
  });
  const details = data?.data;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(acceptInviteSchema),
    defaultValues: {
      password: "",
      role: "",
      email: "",
      firstName: "",
      lastName: "",
    },
  });

  useEffect(() => {
    if (details) {
      reset({
        password: "",
        role: details.roleAssigned.replaceAll("_", " "),
        email: details.email,
        firstName: details.firstName,
        lastName: details.lastName,
      });
    }
  }, [details, reset]);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: acceptInviteFn,
    onSuccess: (data) => {
      toastMessage("success", data?.message);
      router.push("/login");
    },
    onError: (error) => {
      toastMessage("error", extractError(error));
    },
  });

  const values = watch();

  const onSubmit = async () => {
    try {
      await mutateAsync({
        reference: `${reference}`,
        password: values.password,
      });
    } catch (error) {}
  };

  const renderDetails = () => {
    if (isFetching || !reference) return <BigLoader message="Loading..." />;
    if (isError)
      return (
        <div className="w-[85%] mx-auto">
          <FetchError message={extractError(error)} refetch={refetch} />
        </div>
      );
    return (
      <div className="w-[85%] mx-auto">
        <p className="text-[28px] text-primary-black">
          Welcome, {details?.firstName} {details?.lastName}
        </p>
        <p className="text-[16px] text-black-70% mt-[2px]">
          Please create a password to continue. 🚀
        </p>
        <div className="w-full mt-[40px]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full flex flex-col gap-y-10"
          >
            <TextField
              label="Email address"
              {...register("email")}
              error={errors?.email?.message}
              placeholder="Email address"
              disabled
            />
            <TextField
              label="Role assigned"
              {...register("role")}
              error={errors?.role?.message}
              placeholder="Role"
              disabled
              inputClassName="capitalize"
            />
            <PasswordField
              label="Password"
              {...register("password")}
              error={errors?.password?.message}
              placeholder="Enter your password"
            />

            <Button
              type="submit"
              disabled={!isValid || isPending}
              title="Accept Invite"
              loading={isPending}
            />
          </form>
        </div>
      </div>
    );
  };

  return (
    <OnboardingLayout>
      <Title name="Accept Invite" />
      <div className="flex-1 w-full px-[100px] max-2xs:p-[20px] py-[30px] flex items-center">
        {renderDetails()}
      </div>
    </OnboardingLayout>
  );
};

export default InvitationAcceptancePage;
