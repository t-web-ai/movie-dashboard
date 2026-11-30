import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createGenre } from "@/services/genre-service";

export function useCreateGenreMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createGenre,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["genres"] });
    },
  });
}
