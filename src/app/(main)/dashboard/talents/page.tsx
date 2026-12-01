"use client";

import { useEffect, useMemo, useState } from "react";

import { Trophy } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { useTalentManagement } from "@/hooks/talent/use-talent-management";

import { PaginationFilter } from "../_components/pagination/pagination-filter";
import { TableComponent } from "../_components/table/table-component";
import TableSkeleton from "../_components/table/table-skeleton";
import { TalentCreateModal } from "./_components/talent-create-modal";
import { TalentDeleteModal } from "./_components/talent-delete-modal";
import { TalentHeader } from "./_components/talent-header";
import { renderTalentTableColumns } from "./_components/talent-table";
import { TalentUpdateModal } from "./_components/talent-update-modal";
import { TalentActionContextProvider } from "./_contexts/talent-action-context";

export default function Page() {
  const {
    talents,
    talentsResponseLoading,
    foundCount,
    totalPages,
    page,
    limit,
    deleteId,
    handlePage,
    handleLimit,
    totalCount,
    handleSearch,
    search,
    clearFilters,
    selectDeleteId,
    removeDeleteId,
    deleteTalent,
    isTalentDeleting,
    updateTalent,
    isTalentUpdating,
    selectUpdateId,
    removeUpdateId,
    talentUpdateForm,
    updateId,
    talentCreateForm,
    isTalentCreating,
    createTalent,
    isOpenCreateTalentModal,
    openCreateTalentModal,
    closeCreateTalentModal,
    fileLocation,
  } = useTalentManagement();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (talents) {
      setMounted(true);
    }
  }, [talents]);

  const exisitingProfilePreview = useMemo(() => {
    const talent = talents?.find(({ _id }) => _id === updateId);
    if (!talent?.image?.file) return;
    return `${fileLocation}/${talent.image.file}`;
  }, [talents, updateId, fileLocation]);

  if (!mounted)
    return (
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-8 w-50" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-30" />
          </div>
        </div>
        <div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-full" />
          </div>
          <TableSkeleton rowCount={limit} columnCount={4} />
          <div className="flex justify-between">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
          </div>
        </div>
      </div>
    );

  return (
    <div>
      <TalentHeader
        handleSearch={handleSearch}
        search={search}
        clearFilters={clearFilters}
        openCreateTalentModal={openCreateTalentModal}
      />
      <TalentCreateModal
        isOpen={isOpenCreateTalentModal}
        closeModal={closeCreateTalentModal}
        onCreate={createTalent}
        isCreating={isTalentCreating}
        talentCreateForm={talentCreateForm}
      />
      {talentsResponseLoading ? (
        <TableSkeleton rowCount={limit} columnCount={4} />
      ) : (
        <div className="my-2">
          <TalentActionContextProvider
            openDeleteModal={selectDeleteId}
            closeDeleteModal={removeDeleteId}
            isDeleting={isTalentDeleting}
            onDelete={deleteTalent}
            openUpdateModal={selectUpdateId}
            closeUpdateModal={removeUpdateId}
            isUpdating={isTalentUpdating}
            onUpdate={updateTalent}
          >
            <TableComponent items={talents} headers={renderTalentTableColumns(fileLocation)} />
            <TalentDeleteModal deleteId={deleteId} />
            <TalentUpdateModal
              updateId={updateId}
              talentUpdateForm={talentUpdateForm}
              exisitingProfilePreview={exisitingProfilePreview}
            />
          </TalentActionContextProvider>
        </div>
      )}

      {Boolean(foundCount) && (
        <PaginationFilter
          totalPages={totalPages}
          page={page}
          handlePage={handlePage}
          limit={limit}
          handleLimit={handleLimit}
          foundCount={foundCount}
          totalCount={totalCount}
        />
      )}

      {!talentsResponseLoading && !foundCount && (
        <div className="flex h-[50dvh] flex-col items-center justify-center gap-2 p-5">
          <Trophy size={80} className="text-muted-foreground" />
          <div className="shrink-0 text-sm">No talents</div>
        </div>
      )}
    </div>
  );
}
