"use client";

import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

// Fields are white plates with an ink edge, sitting on the paint.
const fieldBase =
  "w-full min-w-0 rounded-[10px] border-[2.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink transition-shadow outline-none placeholder:font-medium placeholder:text-[#5e7383] focus-visible:shadow-[0_0_0_4px_var(--azure)] focus-visible:outline-none disabled:opacity-50 aria-invalid:border-navy";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <input type={type} className={cn(fieldBase, "h-12", className)} {...props} />;
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(fieldBase, "field-sizing-content min-h-20 resize-none py-3", className)}
      {...props}
    />
  );
}

function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return <select className={cn(fieldBase, "h-12", className)} {...props} />;
}

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return <LabelPrimitive.Root className={cn("plate-label block", className)} {...props} />;
}

export { Input, Textarea, NativeSelect, Label };
