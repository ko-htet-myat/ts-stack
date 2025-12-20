import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authAPI } from "..";
import { toast } from "sonner";
import { Route } from "@/routes/(auth)/login";
import type { LoginRequest } from "../types";
// import { useAuthStore } from "@/store/use-auth-store";

export const useLoginMutation = () => {
  const router = Route.useNavigate();
  //   const { setAuth } = useAuthStore();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: LoginRequest) => authAPI.login(payload),
    onSuccess: async (data) => {
      //   setAuth(null,data.accessToken);
      queryClient.invalidateQueries({ queryKey: [""] });
      toast.success("Login successful !");
      await router({ to: "/profile" });
    },
    onError: (error) => {
      console.log(error.message);
      toast.error(error.message);
    },
  });
};
