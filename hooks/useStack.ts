"use client";
import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { UseApi } from "../services/API";

const queryClient = new QueryClient();

export const useStack = {
  Mutation: ({
    Body = {},
    Route,
    Key,
  }: {
    Body: object;
    Route: string;
    Key: string[];
  }) => {
    return useMutation({
      mutationFn: () =>
        UseApi(Route, { method: "POST", body: JSON.stringify(Body) }),
      onSuccess: (Val: object) => {
        queryClient.setQueryData(Key, Val);
      },
    });
  },

  GetQuery: ({ Route, Key }: { Route: string; Key: string[] }) => {
    return useQuery({
      queryKey: Key,
      queryFn: () => UseApi(Route, {}),
    });
  },
};
