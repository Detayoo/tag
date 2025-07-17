import Image from "next/image";
import React from "react";

export const Header = ({ title }: { title: string }) => {
  return (
    <div className="w-full flex items-center justify-between px-6 py-3 bg-primary-white sticky top-0 left-0 z-[2] border-border border-b-[1px]">
      <p className="text-[18px]">{title}</p>

      <div className="py-[10px] px-[20px] flex gap-x-[30px] border border-border rounded-[8px]">
        <div className="flex items-center gap-[10px]">
          <div className="w-[45px] h-[45px] flex justify-center items-center rounded-[50%] bg-[#F3F4F8]">
            <h3 className="text-[18px] font-[600]">FM</h3>
          </div>
          <div>
            <p className="text-[14px]">Feranmi Matthew</p>
            <p className="text-[12px] text-[#6D6D6D]">
              feranmimatthew@mailinator.com
            </p>
          </div>
        </div>

        <Image width={20} height={20} alt="click" src="/icons/upDown.svg" />
      </div>
    </div>
  );
};
