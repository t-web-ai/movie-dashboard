import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateGenre } from "@/services/genre-service";

export function useUpdateGenreMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateGenre,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["genres"] });
    },
  });
}
