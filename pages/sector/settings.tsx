import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";
import DashboardLayout from "@/layout/DashboardLayout";

const SettingsPage = () => {
  return (
    <DashboardLayout title="Settings">
      <div>
        <h1>Settings</h1>
      </div>
    </DashboardLayout>
  );
};

export default AuthenticatedRoute(SettingsPage);
