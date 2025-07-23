import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";

import { useAuth } from "@/contexts";
import { MERCHANT_ROUTES, OPRA_ROUTES } from "@/utils/routes";
export const Sidebar = () => {
  const { user, logout } = useAuth();
  const SIDEBAR_ROUTES =
    user?.role === "operator" ? OPRA_ROUTES : MERCHANT_ROUTES;

  const router = useRouter();
  const currentPath = usePathname();

  const getActiveLink = (path: string) => path === currentPath;

  return (
    <div className="w-[280px] shrink-0 bg-white h-screen flex flex-col">
      <div className="h-[120px] bg-primary/70 flex flex-col justify-center items-center">
        <p className="text-lg font-onest-medium capitalize bg-white rounded-full w-10 h-10 flex items-center justify-center">
          {user?.name?.split(" ")[0]?.charAt(0)}
        </p>
      </div>

      <div className="flex flex-col gap-y-1 py-8 pr-[14px] overflow-y-auto">
        {SIDEBAR_ROUTES?.map((route) => (
          <button
            type="button"
            onClick={() => router.push(route.url)}
            key={route.url}
            className="flex min-h-12 gap-x-8 cursor-pointer"
          >
            <div
              className={`w-[5px] rounded-[5px] h-full ${
                getActiveLink(route.url) ? "bg-primary" : "bg-transparent"
              }`}
            />
            <div
              className={`flex gap-x-4 items-center h-full flex-1 pl-10 rounded-[5px] ${
                getActiveLink(route.url) ? "bg-[#FBB90026]" : "bg-transparent"
              } `}
            >
              <Image
                src={(getActiveLink(route.url) ? route.icon : route.icon) ?? ""}
                width={24}
                height={24}
                alt=""
              />
              <p>{route.name}</p>
            </div>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="py-[10px] h-12 flex items-center gap-8 mt-[10px] border border-transparent cursor-pointer"
        onClick={() => {
          logout();
          router.replace("/login");
        }}
      >
        <div className={`w-[5px] rounded-[5px] h-full opacity-0`} />
        <div className="flex items-center flex-1 pl-10 pr-[14px]">
          <div className="flex items-center gap-x-4">
            <Image
              src="/icons/logout.svg"
              width={24}
              height={24}
              alt="logout"
            />
            <p className="text-[14px]">Logout</p>
          </div>
        </div>
      </button>
    </div>
  );
};
