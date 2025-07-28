import DashboardLayout from "@/layout/DashboardLayout";
import React, { useState } from "react";
import { useRouter } from "next/router";
import { Title } from "@/components/Title";
import { ProfileTab } from "@/components/ProfileTab";
import { ChangePasswordTab } from "@/components/ChangePassword";
import { PaymentsSettings } from "@/components/PaymentsSettings";
import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";

const SettingsAdmin = () => {
  const router = useRouter();
  const TAB_KEYS = ["profile", "password", "payments"] as const;
  const initialTab =
    typeof router.query.tab === "string" &&
    TAB_KEYS.includes(router.query.tab as any)
      ? (router.query.tab as (typeof TAB_KEYS)[number])
      : "profile";

  const [activeTab, setActiveTab] =
    useState<(typeof TAB_KEYS)[number]>(initialTab);

  const handleTabChange = (tab: (typeof TAB_KEYS)[number]) => {
    setActiveTab(tab);
    router.replace(
      {
        pathname: router.pathname,
        query: { ...router.query, tab },
      },
      undefined,
      { shallow: true }
    );
  };

  React.useEffect(() => {
    if (!router.isReady) return;
    const queryTab = router.query.tab as string | undefined;
    if (queryTab && TAB_KEYS.includes(queryTab as any)) {
      setActiveTab(queryTab as (typeof TAB_KEYS)[number]);
    }
  }, [router.isReady, router.query.tab]);

  return (
    <DashboardLayout title="Settings">
      <Title name="Settings" description="Manage your preferences" />
      <div className="p-4 max-2xs:p-2">
        <h2 className="text-[18px] mb-10 max-sm:mb-5">
          Manage your preferences
        </h2>
        <div className="flex gap-x-4 max-sm:gap-x-2  border-b mb-6">
          <button
            className={`px-4 py-2 font-medium border-b-2 max-sm:text-[14px] transition-colors cursor-pointer ${
              activeTab === "profile"
                ? "border-primary text-primary"
                : "border-transparent"
            }`}
            onClick={() => handleTabChange("profile")}
            type="button"
          >
            Profile
          </button>
          <button
            className={`px-4 py-2 font-medium border-b-2 max-sm:text-[14px] transition-colors cursor-pointer ${
              activeTab === "password"
                ? "border-primary text-primary"
                : "border-transparent"
            }`}
            onClick={() => handleTabChange("password")}
            type="button"
          >
            Change Password
          </button>

          <button
            className={`px-4 py-2 font-medium border-b-2 max-sm:text-[14px] transition-colors cursor-pointer ${
              activeTab === "payments"
                ? "border-primary text-primary"
                : "border-transparent"
            }`}
            onClick={() => handleTabChange("payments")}
            type="button"
          >
            Payments Settings
          </button>
        </div>
        {activeTab === "profile" && <ProfileTab />}
        {activeTab === "password" && <ChangePasswordTab />}
        {activeTab === "payments" && <PaymentsSettings />}
      </div>
    </DashboardLayout>
  );
};

export default AuthenticatedRoute(SettingsAdmin);
