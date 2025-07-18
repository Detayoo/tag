import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/layout/DashboardLayout";
import { getStatusFn } from "@/services/queries/sectors";
import { useQueries } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const dashboard = () => {
  const { user } = useAuth();

  const [sectorList] = useQueries({
    queries: [
      {
        queryKey: ["sectors"],
        queryFn: () => getStatusFn(),
      },
    ],
  });

  console.log(sectorList?.data);

  return (
    <DashboardLayout title="Home">
      <div>
        <p className="text-[18px] font-[500]">Sectors List</p>
        <div className="flex gap-[3%] gap-y-[30px] flex-wrap mt-[25px]">
          <div className="bg-white rounded-[5px] w-[31%] border border-border shadow-md px-[10px] py-[20px]">
            <Image
              width={40}
              height={40}
              alt="image"
              src="/icons/institution.svg"
              className="mx-auto"
            />
            <div className="text-center mt-[10px]">
              <h3 className="text-[18px] font-[600]">Sector 1</h3>
            </div>

            <div className="mt-[10px] mb-[20px] flex justify-center gap-[5px]">
              <p className="font-[600]">Manager:</p>
              <p>Babatunde Omidina</p>
            </div>

            <Link
              href="/dashboard/1"
              className="block bg-[#fb9701] py-[10px] text-white text-center rounded-[5px]"
            >
              View Details
            </Link>
          </div>

          <div className="bg-white rounded-[5px] w-[31%] border border-border shadow-md px-[10px] py-[20px]">
            <Image
              width={40}
              height={40}
              alt="image"
              src="/icons/institution.svg"
              className="mx-auto"
            />
            <div className="text-center mt-[10px]">
              <h3 className="text-[18px] font-[600]">Sector 1</h3>
            </div>

            <div className="mt-[10px] mb-[20px] flex justify-center gap-[5px]">
              <p className="font-[600]">Manager:</p>
              <p>Babatunde Omidina</p>
            </div>

            <Link
              href="/dashboard/1"
              className="block bg-[#fb9701] py-[10px] text-white text-center rounded-[5px]"
            >
              View Details
            </Link>
          </div>

          <div className="bg-white rounded-[5px] w-[31%] border border-border shadow-md px-[10px] py-[20px]">
            <Image
              width={40}
              height={40}
              alt="image"
              src="/icons/institution.svg"
              className="mx-auto"
            />
            <div className="text-center mt-[10px]">
              <h3 className="text-[18px] font-[600]">Sector 1</h3>
            </div>

            <div className="mt-[10px] mb-[20px] flex justify-center gap-[5px]">
              <p className="font-[600]">Manager:</p>
              <p>Babatunde Omidina</p>
            </div>

            <Link
              href="/dashboard/1"
              className="block bg-[#fb9701] py-[10px] text-white text-center rounded-[5px]"
            >
              View Details
            </Link>
          </div>

          <div className="bg-white rounded-[5px] w-[31%] border border-border shadow-md px-[10px] py-[20px]">
            <Image
              width={40}
              height={40}
              alt="image"
              src="/icons/institution.svg"
              className="mx-auto"
            />
            <div className="text-center mt-[10px]">
              <h3 className="text-[18px] font-[600]">Sector 1</h3>
            </div>

            <div className="mt-[10px] mb-[20px] flex justify-center gap-[5px]">
              <p className="font-[600]">Manager:</p>
              <p>Babatunde Omidina</p>
            </div>

            <Link
              href="/dashboard/1"
              className="block bg-[#fb9701] py-[10px] text-white text-center rounded-[5px]"
            >
              View Details
            </Link>
          </div>

          <div className="bg-white rounded-[5px] w-[31%] border border-border shadow-md px-[10px] py-[20px]">
            <Image
              width={40}
              height={40}
              alt="image"
              src="/icons/institution.svg"
              className="mx-auto"
            />
            <div className="text-center mt-[10px]">
              <h3 className="text-[18px] font-[600]">Sector 1</h3>
            </div>

            <div className="mt-[10px] mb-[20px] flex justify-center gap-[5px]">
              <p className="font-[600]">Manager:</p>
              <p>Babatunde Omidina</p>
            </div>

            <Link
              href="/dashboard/1"
              className="block bg-[#fb9701] py-[10px] text-white text-center rounded-[5px]"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default dashboard;
