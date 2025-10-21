// app/not-found.tsx
"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50 p-4">
      <Card className="max-w-md text-center border-2 shadow-lg p-6">
        <CardHeader>
          <CardTitle className="text-3xl flex items-center justify-center text-red-600">
            <AlertTriangle className="h-8 w-8 mr-2" />
            404 - Page Not Found
          </CardTitle>
          <CardDescription className="text-gray-700 mt-2">
            Oops! The page you are looking for doesn’t exist or has been moved.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/"
            className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Go Back Home
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
