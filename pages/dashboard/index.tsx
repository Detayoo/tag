import { EmptyList, FetchError } from "@/components";
import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";
import { BigLoader } from "@/components/Loader";
import DashboardLayout from "@/layout/DashboardLayout";
import { getStatusFn } from "@/services/queries/sectors";
import { useQueries } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

const Dashboard = () => {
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
      return <BigLoader message="Loading... please wait" />;
    }

    if (sectorList?.isError) {
      return (
        <FetchError
          refetch={() => sectorList?.refetch()}
          message="Error Fetching Sector"
        />
      );
    }

    if (list?.length === 0) {
      return <EmptyList message1="No Sector Found" />;
    }

    return (
      <div className="flex gap-[3%] gap-y-[30px] flex-wrap mt-[25px]">
        {list?.map((each: any) => (
          <div
            key={each?.id}
            className="bg-white rounded-[5px] w-[31%] max-sm:w-[48%] max-2xs:w-full border border-border shadow-md px-[10px] py-[20px]"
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

            <Link
              href={`/dashboard/${each?.id}`}
              className="block bg-[#0D1430] py-[10px] text-white text-center rounded-[5px]"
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

export default AuthenticatedRoute(Dashboard);
