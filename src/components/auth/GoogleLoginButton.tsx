/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/slices/authSlice";

declare global {
  interface Window {
    google: any;
  }
}

export function GoogleLoginButton() {
  const router = useRouter();
  const dispatch = useDispatch();
  const googleBtnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client?hl=en";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (!window.google || !googleBtnRef.current) return;

      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
        callback: handleGoogleResponse,
      });

      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "rectangular",
        logo_alignment: "center", // Changed to center
        width: 500, // Fixed width to match your fields
      });

      // Additional styling after render
      setTimeout(() => {
        const buttonDiv = googleBtnRef.current?.querySelector(
          'div[role="button"]'
        ) as HTMLElement;
        if (buttonDiv) {
          buttonDiv.style.width = "100%";
          buttonDiv.style.maxWidth = "500px";
          buttonDiv.style.borderRadius = "0.5rem";
          buttonDiv.style.boxShadow = "0 1px 3px 0 rgb(0 0 0 / 0.1)";
          buttonDiv.style.border = "2px solid rgb(209 213 219)";
          buttonDiv.style.transition = "all 0.2s";

          buttonDiv.addEventListener("mouseenter", () => {
            buttonDiv.style.boxShadow = "0 4px 6px -1px rgb(0 0 0 / 0.1)";
            buttonDiv.style.borderColor = "rgb(156 163 175)";
          });

          buttonDiv.addEventListener("mouseleave", () => {
            buttonDiv.style.boxShadow = "0 1px 3px 0 rgb(0 0 0 / 0.1)";
            buttonDiv.style.borderColor = "rgb(209 213 219)";
          });
        }

        // Ensure iframe takes full width
        const iframe = googleBtnRef.current?.querySelector(
          "iframe"
        ) as HTMLElement;
        if (iframe) {
          iframe.style.width = "100%";
          iframe.style.maxWidth = "500px";
        }
      }, 100);
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGoogleResponse = async (response: any) => {
    try {
      const res = await fetch("http://localhost:7000/api/auth/google", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: response.credential }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Google login failed");

      dispatch(setUser(data.user));
      router.push("/profile");
    } catch (err: any) {
      console.error(err);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-2">
      <div ref={googleBtnRef} className="w-full max-w-[500px]" />
    </div>
  );
}
