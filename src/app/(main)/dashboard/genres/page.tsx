"use client";

import { useEffect, useState } from "react";

import { Tags } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { useGenreManagement } from "@/hooks/genre/use-genre-management";

import { PaginationFilter } from "../_components/pagination/pagination-filter";
import { TableComponent } from "../_components/table/table-component";
import TableSkeleton from "../_components/table/table-skeleton";
import { GenreCreateModal } from "./_components/genre-create-modal";
import { GenreDeleteModal } from "./_components/genre-delete-modal";
import { GenreHeader } from "./_components/genre-header";
import { GenreTableColumns } from "./_components/genre-table";
import { GenreUpdateModal } from "./_components/genre-update-modal";
import { GenreActionContextProvider } from "./_contexts/genre-action-context";

export default function Page() {
  const {
    genres,
    genresResponseLoading,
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
    deleteGenre,
    isGenreDeleting,
    updateGenre,
    isGenreUpdating,
    selectUpdateId,
    removeUpdateId,
    genreUpdateForm,
    updateId,
    genreCreateForm,
    isGenreCreating,
    createGenre,
    isOpenCreateGenreModal,
    openCreateGenreModal,
    closeCreateGenreModal,
  } = useGenreManagement();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (genres) {
      setMounted(true);
    }
  }, [genres]);

  function openUpdateModal(id: string) {
    selectUpdateId(id);
    if (!genres) return;
    const genre = genres.find(({ _id }) => _id === id);
    if (!genre) return;
    genreUpdateForm.reset({
      id: genre._id,
      name: genre.name,
    });
  }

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
      <GenreHeader
        handleSearch={handleSearch}
        search={search}
        clearFilters={clearFilters}
        openCreateGenreModal={openCreateGenreModal}
      />
      <GenreCreateModal
        isOpen={isOpenCreateGenreModal}
        closeModal={closeCreateGenreModal}
        onCreate={createGenre}
        isCreating={isGenreCreating}
        genreCreateForm={genreCreateForm}
      />
      {genresResponseLoading ? (
        <TableSkeleton rowCount={limit} columnCount={4} />
      ) : (
        <div className="my-2">
          <GenreActionContextProvider
            openDeleteModal={selectDeleteId}
            closeDeleteModal={removeDeleteId}
            isDeleting={isGenreDeleting}
            onDelete={deleteGenre}
            openUpdateModal={openUpdateModal}
            closeUpdateModal={removeUpdateId}
            isUpdating={isGenreUpdating}
            onUpdate={updateGenre}
          >
            <TableComponent items={genres} headers={GenreTableColumns} />
            <GenreDeleteModal deleteId={deleteId} />
            <GenreUpdateModal updateId={updateId} genreUpdateForm={genreUpdateForm} />
          </GenreActionContextProvider>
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

      {!genresResponseLoading && !foundCount && (
        <div className="flex h-[50dvh] flex-col items-center justify-center gap-2 p-5">
          <Tags size={80} className="text-muted-foreground" />
          <div className="shrink-0 text-sm">No Genress</div>
        </div>
      )}
    </div>
  );
}
