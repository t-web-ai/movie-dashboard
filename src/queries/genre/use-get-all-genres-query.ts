import { useQuery } from "@tanstack/react-query";

import { getAllGenres } from "@/services/genre-service";
import type { GetAllGenresParams } from "@/types/genre";

export function useGetAllGenresQuery(getAllGenresParams: GetAllGenresParams) {
  return useQuery({
    queryKey: ["genres", getAllGenresParams],
    queryFn: () => getAllGenres(getAllGenresParams),
    staleTime: 60000,
    retry: 2,
  });
}
