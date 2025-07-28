import { LoginForm } from "@/Forms/LoginForm";
import { Title } from "@/components/Title";
import { OnboardingLayout } from "@/layout/OnboardingLayout";
import React from "react";

const login = () => {
  return (
    <OnboardingLayout>
      <Title name="Login" />
      <div className="flex-1 w-full px-[100px] max-2xs:p-[20px] py-[30px] flex items-center">
        <div className="w-full">
          <p className="text-[28px] text-primary-black">Welcome back</p>
          <p className="text-[16px] text-black-70% mt-[2px]">
            Login to continue. 🚀
          </p>
          <div className="w-full mt-[40px]">
            <LoginForm />
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default login;
