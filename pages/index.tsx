import { TagForm } from "@/components/TagForm";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full min-h-screen background-main py-[40px]">
      <div className="width-layout">
        <div className="flex justify-between items-center">
          <Image
            width={100}
            height={100}
            alt="logo"
            src="/icons/logo.svg"
            className="w-[130px] h-auto"
          />

          <Link
            href="/login"
            className="bg-white rounded-[5px] text-[14px] px-[25px] py-[10px] max-md:hidden"
          >
            Login
          </Link>
        </div>

        <div className="flex mt-[80px] flex-wrap justify-between gap-y-[40px] items-center">
          <div className="w-[50%] max-md:w-full text-white">
            <h1 className="text-[55px] max-sm:text-[32px] font-[600]">
              Verify Car Registration & Tags with Tag Server.
            </h1>

            <p className="my-[20px]">
              Gain immediate access to crucial car registration and tag data,
              enhancing your operational efficiency.
            </p>

            <Link
              href="/login"
              className="bg-white rounded-[5px] text-black text-[14px] px-[35px] py-[10px] max-md:hidden"
            >
              Login
            </Link>
          </div>
          <div className="w-[45%] max-md:w-full bg-[#F7F7F7] rounded-[13px] p-[24px] max-sm:p-0">
            <TagForm />
          </div>
        </div>
      </div>
    </div>
  );
}
