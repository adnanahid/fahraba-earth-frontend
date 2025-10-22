/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GoogleLoginButton } from "./GoogleLoginButton";
import { useDispatch } from "react-redux";
import { useRegisterMutation } from "@/redux/api/authApi";
import { setUser } from "@/redux/slices/authSlice";

export function RegisterForm() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);

  const [register, { isLoading }] = useRegisterMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await register(form).unwrap();
      dispatch(setUser(data.user));
      router.push("/profile");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <>
      {/* Google Button */}
      <div className="mb-6">
        <GoogleLoginButton />
      </div>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-gray-50 px-2 text-gray-500">or</span>
        </div>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-base">
            Username
          </Label>
          <Input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="py-5"
            placeholder="Username"
            required
          />
          <p className="text-[13px] text-gray-700">
            Username may only contain alphanumeric characters or single hyphens,
            and cannot begin or end with a hyphen.
          </p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-base">
            Email
          </Label>
          <Input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="py-5"
            placeholder="example@mail.com"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-base">
            Password
          </Label>
          <Input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="py-5"
            placeholder="password"
            required
          />
          <p className="text-[13px] text-gray-700">
            Password should be at least 15 characters OR at least 8 characters
            including a number and a lowercase letter.
          </p>
        </div>
        <Button
          type="submit"
          className="w-full mt-6 py-5 bg-[#121212]"
          disabled={isLoading}
        >
          {isLoading ? "Creating..." : "Create Account"}
        </Button>
        <p className="text-[13px] text-gray-700 textj">
          By creating an account, you agree to the Terms of Service. For more
          information about FarabaEarth&apos;s privacy practices, see the
          FarabaEarth Privacy Statement. We&apos;ll occasionally send you
          account-related emails.
        </p>
      </form>
    </>
  );
}
