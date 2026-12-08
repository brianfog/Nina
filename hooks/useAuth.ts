"use client";
import { newUSER, logUSER } from "@/Types/typeLib";
import { useStack } from "./useStack";

export const useAuth = {
  useSignUP: ({ ...user }: { user: newUSER }) => {
    const { mutate, isPending, isError, data } = useStack.Mutation({
      Body: user,
      Route: "/signup",
      Key: ["user"],
    });

    mutate();

    return { isPending, isError, data };
  },

  LogIn: ({ ...user }: { user: logUSER }) => {
    const { mutate, isPending, isError, data } = useStack.Mutation({
      Body: { ...user },
      Route: "/login",
      Key: ["user"],
    });

    mutate();

    return { isPending, isError, data };
  },
};
