import { RegisterForm } from "@/components/auth/RegisterForm";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Register - And fucked up",
  description: "Create a new account",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col lg:grid lg:grid-cols-2">
      {/* Image section */}
      <div className="flex justify-center items-center p-4 lg:relative lg:col-span-1 lg:h-full">
        <Image
          src="/wp13380254-macbook-4k-dark-wallpapers.jpg"
          alt="Logo"
          width={150}
          height={150}
          className="lg:absolute lg:inset-0 lg:w-full lg:h-full lg:object-cover"
        />
      </div>

      {/* Form section */}
      <div className="flex-1 flex flex-col justify-end items-center p-4 lg:items-start lg:justify-center lg:col-span-1">
        <div className="w-full max-w-[500px] mx-auto">
          <div className="w-full">
            <CardHeader>
              <CardTitle className="text-xl mb-12">
                Sign up for FarabaEarth
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RegisterForm />

              {/* Link to login */}
              <p className="mt-4 text-sm text-center text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="inline-block items-center underline"
                >
                  Login <MoveRight className="inline-block w-3" />
                </Link>
              </p>
            </CardContent>
          </div>
        </div>
      </div>
    </div>
  );
}
