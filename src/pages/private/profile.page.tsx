import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/use-auth-store";
import { useNavigate } from "@tanstack/react-router";

export default function ProfilePage() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    // Manually move the user after setting the token
    navigate({ to: "/login" });
  };
  return (
    <div>
      <h2>Profile Page</h2>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}
