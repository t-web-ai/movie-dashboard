import { createGenricContextProvider } from "../../_providers/context-provider";

interface GenreActionContextProps {
  openDeleteModal: (id: string) => void;
  closeDeleteModal: () => void;
  onDelete: () => Promise<null | undefined>;
  isDeleting: boolean;

  openUpdateModal: (id: string) => void;
  closeUpdateModal: () => void;
  onUpdate: () => Promise<null | undefined>;
  isUpdating: boolean;
}
const contextProvider = createGenricContextProvider<GenreActionContextProps>("Genre Action Modal Context");

export const GenreActionContextProvider = contextProvider.GenericContextProvider;
export const useGenreActionContext = contextProvider.useGenericContext;
