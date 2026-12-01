import { createGenricContextProvider } from "../../_providers/context-provider";

interface TalentActionContextProps {
  openDeleteModal: (id: string) => void;
  closeDeleteModal: () => void;
  onDelete: () => Promise<null | undefined>;
  isDeleting: boolean;

  openUpdateModal: (id: string) => void;
  closeUpdateModal: () => void;
  onUpdate: () => Promise<null | undefined>;
  isUpdating: boolean;
}
const contextProvider = createGenricContextProvider<TalentActionContextProps>("Talent Action Modal Context");

export const TalentActionContextProvider = contextProvider.GenericContextProvider;
export const useTalentActionContext = contextProvider.useGenericContext;
