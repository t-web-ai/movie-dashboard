import { useQuery } from "@tanstack/react-query";

import { getAllTalents } from "@/services/talent-service";
import type { GetAllTalentsParams } from "@/types/talent";

export function useGetAllTalentsQuery(getAllTalentsParams: GetAllTalentsParams) {
  return useQuery({
    queryKey: ["talents", getAllTalentsParams],
    queryFn: () => getAllTalents(getAllTalentsParams),
    staleTime: 60000,
    retry: 2,
  });
}
