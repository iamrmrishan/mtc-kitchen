import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

/**
 * Buttons are painted plates: a solid paint fill with a 2.5px ink edge.
 * Pressing sinks the plate; the soft shadow beneath shrinks with it.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] border-[2.5px] border-ink font-sans font-extrabold whitespace-nowrap transition-[transform,box-shadow,background-color,color] duration-150 ease-out select-none disabled:pointer-events-none disabled:opacity-45 active:translate-y-[2px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.15em]",
  {
    variants: {
      variant: {
        // The one main action on a band: deep ink plate, mist sign lettering.
        primary:
          "bg-ink font-sign font-normal tracking-wide text-mist uppercase shadow-[0_10px_22px_-10px_rgb(0_0_0/0.55)] hover:bg-[#163a55] active:shadow-[0_4px_10px_-6px_rgb(0_0_0/0.5)]",
        // Secondary plates on any band.
        plate:
          "bg-white text-ink shadow-[0_6px_14px_-8px_rgb(0_0_0/0.45)] hover:bg-mist active:shadow-none",
        whatsapp:
          "bg-azure text-white shadow-[0_6px_14px_-8px_rgb(0_0_0/0.45)] hover:bg-[#175c7d] active:shadow-none",
        ghost: "border-transparent hover:bg-black/10 active:translate-y-0",
      },
      size: {
        default: "h-12 px-5 text-[15px]",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-7 text-lg",
        icon: "size-11",
        "icon-sm": "size-9 rounded-full",
      },
    },
    defaultVariants: { variant: "plate", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
