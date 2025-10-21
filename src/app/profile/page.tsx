/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetProfileQuery } from "@/redux/api/authApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ProfilePage() {

  const { data: user, isLoading, error } = useGetProfileQuery();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Profile</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>
                {(error as any)?.data?.message || "Error loading profile"}
              </AlertDescription>
            </Alert>
          )}
          {user && (
            <div className="space-y-2">
              <p>
                <strong>Name:</strong> {user.user.name}
              </p>
              <p>
                <strong>Email:</strong> {user.user.email}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
