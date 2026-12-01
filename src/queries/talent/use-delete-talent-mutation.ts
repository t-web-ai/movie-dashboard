import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteTalent } from "@/services/talent-service";

export function useDeleteTalentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTalent,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["talents"] });
    },
  });
}
