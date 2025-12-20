import { useAuthStore } from "@/store/use-auth-store";
import { Link } from "@tanstack/react-router";
import { Activity } from "react";

export default function Header() {
  const { isAuthenticated } = useAuthStore();
  return (
    <div className=" h-25">
      <nav className=" container mx-auto flex items-center justify-center h-full">
        <ul className=" flex gap-3 items-center">
          <li className=" mx-2">
            <Link to="/">Home</Link>
          </li>
          <li className=" mx-2">
            <Link to="/portfolio">Portfolio</Link>
          </li>
          <Activity mode={isAuthenticated ? "hidden" : "visible"}>
            <li className=" mx-2">
              <Link to="/login">Login</Link>
            </li>
          </Activity>
          <Activity mode={isAuthenticated ? "visible" : "hidden"}>
            <li className=" mx-2">
              <Link to="/profile">Profile</Link>
            </li>
          </Activity>
        </ul>
      </nav>
    </div>
  );
}
