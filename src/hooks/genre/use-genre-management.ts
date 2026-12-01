import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useCreateGenreMutation } from "@/queries/genre/use-create-genre-mutation";
import { useDeleteGenreMutation } from "@/queries/genre/use-delete-genre-mutation";
import { useGetAllGenresQuery } from "@/queries/genre/use-get-all-genres-query";
import { useUpdateGenreMutation } from "@/queries/genre/use-update-genre-mutation";
import {
  type GenreCreateInput,
  GenreCreateSchema,
  type GenreUpdateInput,
  GenreUpdateSchema,
} from "@/schemas/genre-schema";
import { handleResponseError } from "@/utils/handle-error-util";

export function useGenreManagement() {
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [deboundSearch, setDeboundSearch] = useState<string>("");

  function handlePage(page: number) {
    if (page >= 1) {
      setPage(page);
    }
  }
  function handleLimit(limit: number) {
    if (limit >= 1) {
      setLimit(limit);
      setPage(1);
    }
  }
  function handleSearch(search: string) {
    setSearch(search);
  }
  useEffect(() => {
    const timer = setTimeout(() => {
      setDeboundSearch(search.trim());
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  function clearFilters() {
    setPage(1);
    setLimit(10);
    setSearch("");
    setDeboundSearch("");
  }

  const { data: genresResponse, isLoading: genresResponseLoading } = useGetAllGenresQuery({
    page: page,
    limit: limit,
    search: deboundSearch ? deboundSearch : undefined,
  });
  const genres = genresResponse?.data?.genres;
  const genresPagination = genresResponse?.data?.pagination;

  const totalPages = genresPagination?.totalPages ?? 0;
  const foundCount = genresPagination?.foundCount ?? 0;
  const totalCount = genresPagination?.totalCount ?? 0;

  const [isOpenCreateGenreModal, setOpenCreateGenreModal] = useState(false);

  function openCreateGenreModal() {
    setOpenCreateGenreModal(true);
  }

  function closeCreateGenreModal() {
    setOpenCreateGenreModal(false);
  }

  const genreCreateForm = useForm<GenreCreateInput>({
    defaultValues: {
      name: "",
    },
    resolver: zodResolver(GenreCreateSchema),
  });

  const createGenreMutation = useCreateGenreMutation();
  async function createGenre(data: GenreCreateInput) {
    try {
      const response = await createGenreMutation.mutateAsync(data);
      toast.success(response.message);
      closeCreateGenreModal();
      genreCreateForm.reset();
    } catch (error) {
      handleResponseError(error);
    }
  }

  const [updateId, setUpdateId] = useState<string | undefined>();

  function selectUpdateId(id: string) {
    setUpdateId(id);

    const genre = genres?.find(({ _id }) => _id === id);
    if (!genre) return;

    genreUpdateForm.reset({
      id: genre._id,
      name: genre.name,
    });
  }

  function removeUpdateId() {
    setUpdateId(undefined);
  }

  const genreUpdateForm = useForm<GenreUpdateInput>({
    defaultValues: {
      id: "",
      name: "",
    },
    resolver: zodResolver(GenreUpdateSchema),
  });

  const updateGenreMutation = useUpdateGenreMutation();
  async function updateGenre(data: GenreUpdateInput) {
    if (!updateId) return null;
    try {
      const response = await updateGenreMutation.mutateAsync({ ...data, id: updateId });
      toast.success(response.message);
      removeUpdateId();
    } catch (error) {
      handleResponseError(error);
    }
  }

  const [deleteId, setDeleteId] = useState<string | undefined>();

  function selectDeleteId(id: string) {
    setDeleteId(id);
  }

  function removeDeleteId() {
    setDeleteId(undefined);
  }

  const deleteGenreMutation = useDeleteGenreMutation();
  async function deleteGenre() {
    if (!deleteId) return null;
    try {
      const response = await deleteGenreMutation.mutateAsync(deleteId);
      toast.success(response.message);
      removeDeleteId();
    } catch (error) {
      handleResponseError(error);
    }
  }

  return {
    page,
    limit,
    search,
    genres,
    genresResponseLoading,
    totalPages,
    foundCount,
    totalCount,
    handlePage,
    handleLimit,
    handleSearch,
    clearFilters,

    isOpenCreateGenreModal,
    genreCreateForm,
    isGenreCreating: createGenreMutation.isPending,
    createGenre: genreCreateForm.handleSubmit(createGenre),
    openCreateGenreModal,
    closeCreateGenreModal,

    isGenreUpdating: updateGenreMutation.isPending,
    updateId,
    genreUpdateForm,
    updateGenre: genreUpdateForm.handleSubmit(updateGenre),
    selectUpdateId,
    removeUpdateId,

    deleteId,
    isGenreDeleting: deleteGenreMutation.isPending,
    selectDeleteId,
    removeDeleteId,
    deleteGenre,
  };
}
