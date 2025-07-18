import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import DashboardLayout from "@/layout/DashboardLayout";
import { Invites, Button } from "@/components";
import { createInviteFn } from "@/services";
import { toastMessage } from "@/utils";
import { InviteModal } from "@/modals";
import { AuthenticatedRoute } from "@/components/AuthenticatedRoute";

const Team = () => {
  const queryClient = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const {} = useMutation({
    mutationFn: createInviteFn,
    onSuccess: (data) => {
      toastMessage("success", data.message);
      queryClient.invalidateQueries({ queryKey: ["invites"] });
    },
  });

  return (
    <DashboardLayout title="Team">
      <div className="flex justify-end">
        <Button
          title="Invite"
          onClick={() => setShowModal(true)}
          className="!w-fit px-5 h-10 text-white"
        />
      </div>
      <Invites />
      <InviteModal
        showModal={showModal}
        closeModal={() => setShowModal(false)}
      />
    </DashboardLayout>
  );
};

export default AuthenticatedRoute(Team);
