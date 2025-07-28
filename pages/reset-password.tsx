import { ResetPasswordForm } from "@/Forms/ResetPasswordForm";
import { Title } from "@/components/Title";
import { OnboardingLayout } from "@/layout/OnboardingLayout";
import React from "react";

const resetPassword = () => {
  return (
    <OnboardingLayout>
      <Title name="Reset Password" />
      <div className="flex-1 w-full px-[100px] max-2xs:p-[20px] py-[30px] flex items-center">
        <div className="w-full">
          <p className="text-[28px] text-primary-black">Reset Password</p>
          <p className="text-[16px] text-black-70% mt-[2px]">
            Must be at least 8 characters 🚀
          </p>

          <div className="w-full mt-[40px]">
            <ResetPasswordForm />
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default resetPassword;
