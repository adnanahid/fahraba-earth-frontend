"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useGetProfileQuery } from "@/redux/api/authApi";
import { useLogout } from "@/lib/hooks/useLogout";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const { data: user } = useGetProfileQuery();
  const logout = useLogout();
  // Add at the top of the component
  const pathname = usePathname();

  // Don't show navbar on login or register pages
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  return (
    <nav className="bg-black text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold tracking-wide">
              FarabaEarth
            </Link>
          </div>

          {user ? (
            <div>
              <span className="mr-4">Hello, {user.user.name}</span>
              <Link href="/profile">
                <Button className="bg-white text-black hover:bg-gray-200">
                  Profile
                </Button>
              </Link>
              <Button onClick={logout} variant="ghost">
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button className="bg-white text-black hover:bg-gray-200">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-white text-black hover:bg-gray-200">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
