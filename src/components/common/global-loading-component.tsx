import { Loader } from "lucide-react";
export default function GlobalLoadingComponent() {
  return (
    <div className="flex top-0 left-0 h-screen items-center justify-center">
      <Loader className=" animate-spin text-primary duration-300" size={40} />
    </div>
  );
}
