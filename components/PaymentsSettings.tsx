import { getFeesFn } from "@/services/queries/payments";
import { useQueries } from "@tanstack/react-query";
import React, { useState } from "react";
import { BigLoader } from "./Loader";
import { formatNumber } from "@/utils";
import { ChangeFeeModal } from "@/modals/ChangeFeeModal";

export const naira = <>&#8358;</>;

export const PaymentsSettings = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState("");

  const [residentialList, nonResidentialList] = useQueries({
    queries: [
      {
        queryKey: ["residential"],
        queryFn: () =>
          getFeesFn({
            type: "residential",
          }),
      },
      {
        queryKey: ["non-residential"],
        queryFn: () =>
          getFeesFn({
            type: "non-residential",
          }),
      },
    ],
  });

  const residentialData = residentialList?.data?.data;
  const nonResidentialData = nonResidentialList?.data?.data;

  return (
    <div>
      <div className="p-2">
        {residentialList?.isFetching || nonResidentialList?.isFetching ? (
          <BigLoader />
        ) : (
          <div className="">
            <div className="flex gap-[20px] flex-wrap">
              <div className="bg-white rounded-[5px] w-[38%] max-md:w-[49%] max-sm:w-full border border-border shadow-md p-[20px]">
                <h3 className="text-[18px] font-[600] pb-[5px] border-b border-border">
                  Residential Fee
                </h3>

                <div className="py-[10px]">
                  <div className="text-center mt-[5px] mb-[10px]">
                    <h3 className="text-[30px] font-[600]">
                      {naira}
                      {formatNumber(residentialData?.amount ?? "")}
                    </h3>
                  </div>

                  <div className="my-[5px]">
                    <div className="flex gap-[5px] text-[14px]">
                      <p className="font-[600]">Description:</p>
                      <p className="opacity-70">
                        {residentialData?.description ?? ""}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedType("residential");
                    setShowModal(true);
                  }}
                  className="block bg-[#0D1430] cursor-pointer w-full py-[10px] text-[14px] font-[600] text-white text-center rounded-[5px]"
                >
                  Change Residential Fee
                </button>
              </div>

              <div className="bg-white rounded-[5px] w-[38%] max-md:w-[49%] max-sm:w-full border border-border shadow-md p-[20px]">
                <h3 className="text-[18px] font-[600] pb-[5px] border-b border-border">
                  Non-Residential Fee
                </h3>

                <div className="py-[10px]">
                  <div className="text-center mt-[5px] mb-[10px]">
                    <h3 className="text-[30px] font-[600]">
                      {naira}
                      {formatNumber(nonResidentialData?.amount ?? "")}
                    </h3>
                  </div>

                  <div className="my-[5px]">
                    <div className="flex gap-[5px] text-[14px]">
                      <p className="font-[600]">Description:</p>
                      <p className="opacity-70">
                        {nonResidentialData?.description ?? ""}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedType("non-residential");
                    setShowModal(true);
                  }}
                  className="block bg-[#0D1430] cursor-pointer w-full py-[10px] text-[14px] font-[600] text-white text-center rounded-[5px]"
                >
                  Change Non-Residential Fee
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <ChangeFeeModal
        refetch={() => {
          residentialList.refetch();
          nonResidentialList.refetch();
        }}
        type={selectedType}
        closeModal={() => setShowModal(false)}
        showModal={showModal}
      />
    </div>
  );
};
