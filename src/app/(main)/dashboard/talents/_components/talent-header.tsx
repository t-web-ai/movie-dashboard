import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCheckPermission } from "@/hooks/auth/use-check-permission";

import { Breadcrumb } from "../../_components/header/breadcrumb";

interface TalentHeaderProps {
  handleSearch: (search: string) => void;
  search: string;
  clearFilters: () => void;
  openCreateTalentModal: () => void;
}

export function TalentHeader({ handleSearch, search, clearFilters, openCreateTalentModal }: TalentHeaderProps) {
  const hasCreatePermission = useCheckPermission("talent", "create");
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Breadcrumb items={["Dashboard"]} currentPage="Talent Management" />
        <div className="flex gap-2">
          <Button onClick={openCreateTalentModal} disabled={!hasCreatePermission}>
            Create New <Plus />
          </Button>
          <Button onClick={clearFilters} variant="secondary">
            Clear Filters
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <div className="grow">
          <Input
            placeholder="Enter talent name"
            name="search"
            id="search"
            autoComplete="off"
            value={search}
            onChange={(event) => {
              handleSearch(event.target.value);
            }}
          />
        </div>
      </div>
    </div>
  );
}
