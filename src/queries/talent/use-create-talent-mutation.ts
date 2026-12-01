import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTalent } from "@/services/talent-service";

export function useCreateTalentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTalent,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["talents"] });
    },
  });
}
