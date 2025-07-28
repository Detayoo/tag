import Image from "next/image";
import { useState } from "react";

import { useAuth } from "@/contexts";
import router from "next/router";
import { MobileNav } from "@/modals/MobileNav";

export const Header = ({ title }: { title: string }) => {
  const { user, logout } = useAuth();
  const [dropdown, setDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="w-full flex items-center justify-between px-6 max-2xs:px-3 py-3 bg-white sticky top-0 left-0 z-[2] border-border border-b-[1px]">
      <p className="text-[18px] max-md:hidden">{title}</p>

      <button
        onClick={() => setShowModal(true)}
        className="hidden max-md:block"
      >
        <Image
          width={30}
          height={30}
          alt="hamburger"
          src="/icons/hamburger.svg"
        />
      </button>

      <div className="py-[6px] px-[12px] flex gap-x-[30px] border border-border rounded-[10px]">
        <div className="flex items-center gap-[10px]">
          <div className="w-[45px] h-[45px] flex justify-center items-center rounded-[50%] bg-primary">
            <h3 className="text-[18px] font-geist-medium text-white">
              {user?.name?.charAt(0)?.toUpperCase()}
            </h3>
          </div>
          <div>
            <p className="text-[14px] capitalize">{user?.name}</p>
            <p className="text-[12px] text-[#6D6D6D]">{user?.email}</p>
          </div>
        </div>

        <Image
          width={20}
          height={20}
          alt="click"
          src="/icons/upDown.svg"
          className="cursor-pointer"
          onClick={() => setDropdown(!dropdown)}
        />

        {dropdown && (
          <button
            onClick={() => setDropdown(false)}
            className="h-screen w-screen bg-black/50 fixed top-0 right-0 fast_animation"
          ></button>
        )}
        <div
          className={`w-[15rem] bg-white rounded-[5px] shadow-sm drop-shadow-sm border-gray-100 border-[1px] absolute z-[10] right-6 fast_animation overflow-hidden py-2 px-6 ${
            dropdown
              ? "top-[5rem] visible opacity-100"
              : "top-[2rem] invisible opacity-0"
          }`}
        >
          <button
            type="button"
            className="w-full py-4 text-sm flex items-center gap-x-5 cursor-pointer border-list-line-gray border-b-[1px]"
            onClick={() => {
              setDropdown(false);
              if (user?.role === "opra") {
                router.push("/settings");
              } else {
                router.push("/sector/settings");
              }
            }}
          >
            <Image
              src="/icons/nav/cog.svg"
              alt="Profile Icon"
              width={20}
              height={20}
            />
            Settings
          </button>
          <button
            type="button"
            className="w-full py-4 text-sm  flex items-center gap-x-5 cursor-pointer"
            onClick={() => {
              router.replace("/login");
              logout();
            }}
          >
            <Image
              src="/icons/logout.svg"
              alt="Logout Icon"
              width={20}
              height={20}
            />
            Logout
          </button>
        </div>
      </div>

      <MobileNav showModal={showModal} closeModal={() => setShowModal(false)} />
    </div>
  );
};
