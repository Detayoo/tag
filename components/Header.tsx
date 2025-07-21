import Image from "next/image";
import React from "react";
import { useAuth } from "@/contexts";

export const Header = ({ title }: { title: string }) => {
  const { user } = useAuth();
  return (
    <div className="w-full flex items-center justify-between px-6 py-3 bg-primary-white sticky top-0 left-0 z-[2] border-border border-b-[1px]">
      <p className="text-[18px]">{title}</p>

      <div className="py-[6px] px-[12px] flex gap-x-[30px] border border-border rounded-[10px]">
        <div className="flex items-center gap-[10px]">
          <div className="w-[45px] h-[45px] flex justify-center items-center rounded-[50%] bg-[#F3F4F8]">
            <h3 className="text-[18px] font-[600]">
              {user?.name?.charAt(0)?.toUpperCase()}
            </h3>
          </div>
          <div>
            <p className="text-[14px] capitalize">{user?.name}</p>
            <p className="text-[12px] text-[#6D6D6D]">{user?.email}</p>
          </div>
        </div>

        <Image width={20} height={20} alt="click" src="/icons/upDown.svg" />
      </div>
    </div>
  );
};
