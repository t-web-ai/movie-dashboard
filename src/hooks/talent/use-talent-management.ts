import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useCreateTalentMutation } from "@/queries/talent/use-create-talent-mutation";
import { useDeleteTalentMutation } from "@/queries/talent/use-delete-talent-mutation";
import { useGetAllTalentsQuery } from "@/queries/talent/use-get-all-talents-query";
import { useUpdateTalentMutation } from "@/queries/talent/use-update-talent-mutation";
import {
  type TalentCreateInput,
  TalentCreateSchema,
  type TalentUpdateInput,
  TalentUpdateSchema,
} from "@/schemas/talent-schema";
import { handleResponseError } from "@/utils/handle-error-util";

export function useTalentManagement() {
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

  const { data: talentsResponse, isLoading: talentsResponseLoading } = useGetAllTalentsQuery({
    page: page,
    limit: limit,
    search: deboundSearch ? deboundSearch : undefined,
  });
  const talents = talentsResponse?.data?.talents;
  const talentsPagination = talentsResponse?.data?.pagination;

  const totalPages = talentsPagination?.totalPages ?? 0;
  const foundCount = talentsPagination?.foundCount ?? 0;
  const totalCount = talentsPagination?.totalCount ?? 0;
  const fileLocation = talentsPagination?.fileLocation?.talent;

  const [isOpenCreateTalentModal, setOpenCreateTalentModal] = useState(false);

  function openCreateTalentModal() {
    setOpenCreateTalentModal(true);
  }

  function closeCreateTalentModal() {
    setOpenCreateTalentModal(false);
  }

  const talentCreateForm = useForm<TalentCreateInput>({
    defaultValues: {
      name: "",
    },
    resolver: zodResolver(TalentCreateSchema),
  });

  const createTalentMutation = useCreateTalentMutation();
  async function createTalent(data: TalentCreateInput) {
    try {
      const response = await createTalentMutation.mutateAsync(data);
      toast.success(response.message);
      closeCreateTalentModal();
      talentCreateForm.reset();
    } catch (error) {
      handleResponseError(error);
    }
  }

  const [updateId, setUpdateId] = useState<string | undefined>();

  function selectUpdateId(id: string) {
    setUpdateId(id);

    const talent = talents?.find(({ _id }) => _id === id);
    if (!talent) return;

    talentUpdateForm.reset({
      id: talent._id,
      name: talent.name,
    });
  }

  function removeUpdateId() {
    setUpdateId(undefined);
  }

  const talentUpdateForm = useForm<TalentUpdateInput>({
    defaultValues: {
      id: "",
      name: "",
    },
    resolver: zodResolver(TalentUpdateSchema),
  });

  const updateTalentMutation = useUpdateTalentMutation();
  async function updateTalent(data: TalentUpdateInput) {
    if (!updateId) return null;
    try {
      const response = await updateTalentMutation.mutateAsync({ ...data, id: updateId });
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

  const deleteTalentMutation = useDeleteTalentMutation();
  async function deleteTalent() {
    if (!deleteId) return null;
    try {
      const response = await deleteTalentMutation.mutateAsync(deleteId);
      toast.success(response.message);
      removeDeleteId();
    } catch (error) {
      handleResponseError(error);
    }
  }

  return {
    page,
    search,
    limit,
    talents,
    talentsResponseLoading,
    totalPages,
    foundCount,
    totalCount,
    fileLocation,
    handlePage,
    handleLimit,
    handleSearch,
    clearFilters,

    isOpenCreateTalentModal,
    isTalentCreating: createTalentMutation.isPending,
    talentCreateForm,
    openCreateTalentModal,
    closeCreateTalentModal,
    createTalent: talentCreateForm.handleSubmit(createTalent),

    isTalentUpdating: updateTalentMutation.isPending,
    updateId,
    talentUpdateForm,
    updateTalent: talentUpdateForm.handleSubmit(updateTalent),
    selectUpdateId,
    removeUpdateId,

    deleteId,
    isTalentDeleting: deleteTalentMutation.isPending,
    selectDeleteId,
    removeDeleteId,
    deleteTalent,
  };
}
