import { useQuery } from "@tanstack/react-query";

import { getSingleTalent } from "@/services/talent-service";

export function useGetTalentQuery(id: string) {
  return useQuery({
    queryKey: ["talents", id],
    queryFn: () => getSingleTalent(id),
    staleTime: 60000,
    retry: 2,
  });
}
