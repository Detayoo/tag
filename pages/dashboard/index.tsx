import { EmptyList, FetchError } from "@/components";
import { BigLoader } from "@/components/Loader";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/layout/DashboardLayout";
import { getStatusFn } from "@/services/queries/sectors";
import { useQueries } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Dashboard = () => {
  const { user } = useAuth();

  const [sectorList] = useQueries({
    queries: [
      {
        queryKey: ["sectors"],
        queryFn: () => getStatusFn(),
      },
    ],
  });

  const list = sectorList?.data?.data;

  const renderSector = () => {
    if (sectorList?.isFetching) {
      return <BigLoader />;
    }

    if (sectorList?.isError) {
      return (
        <FetchError
          refetch={() => sectorList?.refetch()}
          errorCode={403}
          message="Error Fetching Sector"
        />
      );
    }

    if (list.length === 0) {
      return <EmptyList message1="No Sector Found" />;
    }

    return (
      <div className="flex gap-[3%] gap-y-[30px] flex-wrap mt-[25px]">
        {list?.map((each: any) => (
          <div
            key={each?.id}
            className="bg-white rounded-[5px] w-[31%] border border-border shadow-md px-[10px] py-[20px]"
          >
            <Image
              width={40}
              height={40}
              alt="image"
              src="/icons/institution.svg"
              className="mx-auto"
            />
            <div className="text-center mt-[5px] mb-[10px]">
              <h3 className="text-[18px] font-[600]">{each?.name}</h3>
            </div>

            {/* <div className="mt-[10px] mb-[20px] flex justify-center gap-[5px]">
          <p className="font-[600]">Manager:</p>
          <p>Babatunde Omidina</p>
        </div> */}

            <Link
              href={`/dashboard/${each?.id}`}
              className="block bg-[#fb9701] py-[10px] text-white text-center rounded-[5px]"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    );
  };

  return (
    <DashboardLayout title="Home">
      <div>
        <p className="text-[18px] font-[500]">Sectors List</p>
        {renderSector()}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
