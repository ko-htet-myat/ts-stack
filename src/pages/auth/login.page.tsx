import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/use-auth-store";
import { useNavigate, useSearch } from "@tanstack/react-router";

export default function LoginPage() {
  const { setToken } = useAuthStore();
  const navigate = useNavigate();
  const search = useSearch({ from: "/(auth)/login" }); // Get the redirect search param
  const handleLogin = () => {
    setToken("hello");

    // Manually move the user after setting the token
    navigate({ to: search.redirect || "/profile" });
  };
  return (
    <div>
      <Button onClick={handleLogin}>Login</Button>
    </div>
  );
}
