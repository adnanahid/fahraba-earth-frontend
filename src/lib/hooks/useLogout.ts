import { useDispatch } from "react-redux";
import { setUser } from "@/redux/slices/authSlice";
import { useRouter } from "next/navigation";

export const useLogout = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const logout = async () => {
    try {
      await fetch("http://localhost:7000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      // Clear Redux state
      dispatch(setUser(null));

      // Redirect to login page
      router.push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return logout;
};
