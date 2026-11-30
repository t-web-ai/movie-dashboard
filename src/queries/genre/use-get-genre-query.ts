import { useQuery } from "@tanstack/react-query";

import { getSingleGenre } from "@/services/genre-service";

export function useGetGenreQuery(id: string) {
  return useQuery({
    queryKey: ["genres", id],
    queryFn: () => getSingleGenre(id),
    staleTime: 60000,
    retry: 2,
  });
}
