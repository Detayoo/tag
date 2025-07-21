import { useAuth } from "@/contexts/AuthContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { ReactNode, useEffect } from "react";

export const OnboardingLayout = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  const { user } = useAuth();
  const Router = useRouter();

  useEffect(() => {
    if (user?.email && user?.role === "opra") {
      Router?.replace("/dashboard");
    }

    if (user?.email && user?.role === "sector_controller") {
      Router?.replace("/sector/members");
    }
  }, [user?.email, user?.role]);

  return (
    <div className="w-full h-screen flex">
      <div className="w-[50%] h-full background-auth" />
      <div className="w-[50%] h-full flex flex-col relative overflow-y-auto">
        <div className="w-full h-[10vh] bg-primary-white sticky left-0 top-0 flex items-center pl-[30px]">
          {/* <Link href="/" className="relative w-[181px] h-[32.56px]">
            <Image src="/icons/new-logo.svg" alt="Moniebag Logo" fill />
          </Link> */}
        </div>
        {children}
      </div>
    </div>
  );
};
