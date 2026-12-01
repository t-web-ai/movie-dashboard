import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateTalent } from "@/services/talent-service";

export function useUpdateTalentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTalent,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["talents"] });
    },
  });
}
