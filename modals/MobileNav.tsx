import Image from "next/image";
import { ModalContainer } from "@/components/ModalContainer";
import { useAuth } from "@/contexts";
import { MERCHANT_ROUTES, OPRA_ROUTES } from "@/utils/routes";
import { useRouter } from "next/router";
import { usePathname } from "next/navigation";
import Link from "next/link";

export const MobileNav = ({
  showModal,
  closeModal,
}: {
  showModal: boolean;
  closeModal: () => void;
}) => {
  const { user, logout } = useAuth();
  const SIDEBAR_ROUTES = user?.role === "opra" ? OPRA_ROUTES : MERCHANT_ROUTES;

  const router = useRouter();

  const pathname = usePathname();

  const getActiveLink = (link: string) => {
    if (pathname?.startsWith(link)) {
      return true;
    }
    return false;
  };

  return (
    <ModalContainer showModal={showModal} closeModal={closeModal}>
      <div
        className={`fixed z-[100] w-[50%] max-sm:w-[80%] h-[100vh] max-sm:h-full top-0 bg-white flex flex-col ${
          showModal ? "left-0" : "left-[-30rem]"
        } fast_animation overflow-y-auto`}
      >
        {/* <div className="px-6 pb-7 border-b border-b-[#EBEBEB] flex justify-between items-center">
          <p className="text-[20px] 2xs:text-base font-onest-medium">
            Tag Details
          </p>
          <Image
            onClick={closeModal}
            src="/icons/close-modal.svg"
            width={20}
            height={20}
            alt=""
            className="cursor-pointer"
          />
        </div> */}

        <div className="w-full bg-white flex flex-col">
          <div className="h-[120px] bg-primary flex flex-col justify-center items-center relative">
            <div>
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

            <Image
              onClick={closeModal}
              src="/icons/close-modal-white.svg"
              width={20}
              height={20}
              alt=""
              className="cursor-pointer absolute right-[10px] top-[10px]"
            />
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
                    getActiveLink(route.url)
                      ? "bg-[#0D1430] text-white"
                      : "bg-transparent text-[#0D1430]"
                  } `}
                >
                  <Image
                    src={
                      (getActiveLink(route.url)
                        ? route.activeIcon
                        : route.icon) ?? ""
                    }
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
              router.replace("/login");
              logout();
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
      </div>
    </ModalContainer>
  );
};
