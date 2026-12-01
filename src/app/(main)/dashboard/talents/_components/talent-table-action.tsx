import { Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCheckPermission } from "@/hooks/auth/use-check-permission";

import { useTalentActionContext } from "../_contexts/talent-action-context";

interface TalentTableActionProps {
  id: string;
}
export function TalentTableAction({ id }: TalentTableActionProps) {
  const { openDeleteModal, openUpdateModal } = useTalentActionContext();
  const hasDeletePermission = useCheckPermission("talent", "delete");
  const hasUpdatePermission = useCheckPermission("talent", "update");
  return (
    <div className="flex gap-2 capitalize">
      <Button variant="destructive" onClick={() => openDeleteModal(id)} disabled={!hasDeletePermission}>
        Delete <Trash />
      </Button>
      <Button variant="outline" onClick={() => openUpdateModal(id)} disabled={!hasUpdatePermission}>
        Edit <Trash />
      </Button>
    </div>
  );
}
