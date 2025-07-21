import Image from "next/image";
import React from "react";
import { usePathname } from "next/navigation";
import { OPRA_ROUTES, MERCHANT_ROUTES } from "@/utils/routes";
import Link from "next/link";
import { useAuth } from "@/contexts";
import { useRouter } from "next/router";

// import { SIDEBAR_ROUTES } from "@/utils";

export const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();
  const SIDEBAR_ROUTES =
    user?.role?.toLowerCase() === "opra" ? OPRA_ROUTES : MERCHANT_ROUTES;

  const activeLink = (link: string) => {
    if (pathname?.startsWith(link)) {
      return true;
    }
    return false;
  };

  return (
    <div className="w-[280px] bg-[#f3f4f8] border-r border-border h-screen p-[20px]">
      <div className="bg-white p-[10px] rounded-[5px] flex">
        {/* <Image width={40} height={40} src={} alt="" /> */}
        <h3 className="font-[600]">Title</h3>
      </div>

      <div className="mt-[30px]">
        <p>Menu</p>

        <div className="flex flex-col gap-y-[10px] mt-[15px]">
          {SIDEBAR_ROUTES?.map((route) => (
            <Link
              className={`p-[10px] rounded-[5px] border flex items-center gap-[10px] ${
                activeLink(route.url)
                  ? "bg-white border-border"
                  : "border-transparent"
              }`}
              href={route?.url ?? ""}
              key={route.url}
            >
              <Image
                src={route?.icon}
                width={24}
                height={24}
                alt={route?.name}
              />
              <p
                className={`text-[14px] ${
                  activeLink(route.url) ? "font-[500]" : ""
                } `}
              >
                {route?.name}
              </p>
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="p-[10px] flex  items-center gap-[10px] mt-[10px] border border-transparent"
          onClick={() => {
            logout();
            router.push("/login");
          }}
        >
          <Image src="/icons/logout.svg" width={24} height={24} alt="logout" />
          <p className="text-[14px]">Logout</p>
        </button>
      </div>
    </div>
  );
};
