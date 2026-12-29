"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";
import { CircleCheckIcon, OctagonXIcon, Loader2Icon } from "lucide-react";

/** Toasts are small painted plates: mist blue for done, white for errors. */
export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      icons={{
        success: <CircleCheckIcon className="size-5" />,
        error: <OctagonXIcon className="size-5 text-navy" />,
        loading: <Loader2Icon className="size-5 animate-spin" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            "!font-sans !rounded-xl !border-[2.5px] !border-ink !bg-white !text-ink !shadow-[0_16px_30px_-14px_rgb(0_0_0/0.6)]",
          success: "!bg-mist",
          title: "!font-extrabold !text-[15px]",
          description: "!text-[#34495a] !text-sm",
        },
      }}
      {...props}
    />
  );
}
