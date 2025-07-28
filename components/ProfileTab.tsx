import React from "react";

import { useAuth } from "@/contexts/AuthContext";
import { LoggedInUser } from "@/types";

export const ProfileTab = () => {
  const { user: userData } = useAuth();
  const user: LoggedInUser | null = userData;

  return (
    <div className="mb-6">
      <h3 className="font-semibold bg-[#0D14300D] h-12 flex items-center px-4 capitalize">
        user information
      </h3>
      <div className="grid grid-cols-3 max-sm:grid-cols-1 gap-x-4 gap-y-9 bg-white px-4 py-7 rounded-b-[10px]">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] opacity-80">Name</span>
          <span className="text-sm font-geist-medium">{user?.name ?? "-"}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[13px] opacity-80">Email Address</span>
          <span className="text-sm font-geist-medium">
            {user?.email ?? "-"}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[13px] opacity-80">Role</span>
          <span className="text-sm capitalize font-geist-medium">
            {user?.role?.replaceAll("_", " ") ?? "-"}
          </span>
        </div>
      </div>
    </div>
  );
};
