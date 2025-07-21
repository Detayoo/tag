import { ForgotPasswordForm } from "@/Forms/ForgotPasswordForm";
import { Title } from "@/components/Title";
import { OnboardingLayout } from "@/layout/OnboardingLayout";
import React from "react";

const forgotPassword = () => {
  return (
    <OnboardingLayout>
      <Title name="Forgot Password" />
      <div className="flex-1 w-full px-[100px] py-[30px] flex items-center">
        <div className="w-full">
          <p className="text-[28px] text-primary-black">Forgot Password</p>
          <p className="text-[16px] text-black-70% mt-[2px]">
            Enter your email and an email will be sent to you 🚀
          </p>
          <div className="w-full mt-[40px]">
            <ForgotPasswordForm />
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default forgotPassword;
