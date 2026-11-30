import { Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCheckPermission } from "@/hooks/auth/use-check-permission";

import { useGenreActionContext } from "../_contexts/genre-action-context";

interface GenreTableActionProps {
  id: string;
}
export function GenreTableAction({ id }: GenreTableActionProps) {
  const { openDeleteModal, openUpdateModal } = useGenreActionContext();
  const hasDeletePermission = useCheckPermission("genre", "delete");
  const hasUpdatePermission = useCheckPermission("genre", "update");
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
