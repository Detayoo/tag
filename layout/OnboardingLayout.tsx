import { useRouter } from "next/navigation";
import React, { ReactNode, useEffect } from "react";

import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import Image from "next/image";

export const OnboardingLayout = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.email && user?.role === "opra") {
      router?.replace("/dashboard");
    }

    if (user?.email && user?.role === "sector_controller") {
      router?.replace("/sector/members");
    }
  }, [user?.email, user?.role]);

  return (
    <div className="w-full h-screen flex">
      <div className="w-[50%] p-[30px] h-full background-auth">
        <Link href="/">
          <Image
            width={100}
            height={100}
            alt="logo"
            className="w-[130px] h-auto"
            src="/icons/logo.svg"
          />
        </Link>
      </div>
      <div className="w-[50%] h-full flex flex-col relative overflow-y-auto">
        <div className="w-full h-[10vh] bg-primary-white sticky left-0 top-0 flex items-center pl-[30px]"></div>
        {children}
      </div>
    </div>
  );
};
