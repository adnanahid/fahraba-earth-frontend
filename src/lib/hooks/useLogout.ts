import { useLogoutMutation } from "@/redux/api/authApi";
import { useRouter } from "next/navigation";

export const useLogout = () => {
  const [logoutMutation] = useLogoutMutation();
  const router = useRouter();

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
      router.push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return logout;
};
