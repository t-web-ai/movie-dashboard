import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteGenre } from "@/services/genre-service";

export function useDeleteGenreMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteGenre,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["genres"] });
    },
  });
}
