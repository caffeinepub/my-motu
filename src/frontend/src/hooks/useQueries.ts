import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetResponse() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean | null>({
    queryKey: ["response"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getResponse();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitResponse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (isLoved: boolean) => {
      if (!actor) throw new Error("No actor");
      return actor.submitResponse(isLoved);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["response"] });
    },
  });
}
