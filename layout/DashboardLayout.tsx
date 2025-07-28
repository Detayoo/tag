import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { ReactNode, Ref } from "react";

const DashboardLayout = ({
  children,
  childrenRef,
  title,
}: {
  children: ReactNode;
  title: string;
  childrenRef?: Ref<HTMLDivElement>;
}) => {
  return (
    <div className="flex h-screen max-sm:h-full">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header title={title} />

        <div
          ref={childrenRef}
          className="flex-1 overflow-y-auto p-8 max-sm:p-3 bg-[#f9f9f9]"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
