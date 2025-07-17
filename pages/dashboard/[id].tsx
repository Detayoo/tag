import DashboardLayout from "@/layout/DashboardLayout";
import Image from "next/image";
import React from "react";

const sectionManagers = () => {
  const list = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  return (
    <DashboardLayout title="Sector 1">
      <div>
        <h3 className="text-[18px] mb-[10px] font-[500]">Tags List</h3>
        <div className="flex justify-between">
          <form className="flex items-center text-sm px-4 gap-x-2 border border-border rounded-[3px]">
            <Image src="/icons/search.svg" alt="" width={20} height={20} />
            <input
              type="text"
              placeholder="Search by Tag number"
              //   value={search}
              //   onChange={(e) => setSearch(e.target.value)}
              className="p-2 rounded-[3px] placeholder:text-[#2D424D4D] border-none outline-none"
            />
          </form>

          <div className="flex gap-[10px]">
            <button className="bg-[#fb9701] text-white px-[20px] border border-[#fb9701] py-[10px] flex gap-[5px] cursor-pointer items-center rounded-[5px]">
              <Image width={24} height={24} alt="add" src="/icons/plus.svg" />
              <p className="font-[500]">New New Tag</p>
            </button>

            <button className="border border-[#fb9701] text-[#fb9701] px-[20px] py-[10px] flex gap-[5px] cursor-pointer items-center rounded-[5px]">
              <Image
                width={24}
                height={24}
                alt="add"
                src="/icons/clipboard-text.svg"
              />
              <p className="font-[500]">Import Tags</p>
            </button>
          </div>
        </div>

        <div className="mt-[20px] pb-[10px] rounded-[5px] border border-border">
          <div className="px-[20px] font-[500] text-[12px] py-[10px] border-b border-border bg-[#f3f4f8] flex">
            <p className="w-[22%] pr-[10px]">Tag Number</p>
            <p className="w-[22%] pr-[10px]">Vehicle Number</p>
            <p className="w-[22%] pr-[10px]">Vehicle Manufacturer</p>
            <p className="w-[22%] pr-[10px]">Vehicle Model & Year</p>
            <p className="w-[12%] pr-[10px]">Action</p>
          </div>
          {list?.map((index) => (
            <div
              key={index}
              className="px-[20px] text-[12px] py-[7px] border-b border-border zebra flex"
            >
              <p className="w-[22%] pr-[10px]">625365YU</p>
              <p className="w-[22%] pr-[10px]">AU 674 ABU</p>
              <p className="w-[22%] pr-[10px]">Toyota Camry</p>
              <p className="w-[22%] pr-[10px]">Camry LE 2016</p>
              <div className="w-[12%]">
                <Image
                  width={24}
                  height={24}
                  src="/icons/more.svg"
                  alt="more"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default sectionManagers;
