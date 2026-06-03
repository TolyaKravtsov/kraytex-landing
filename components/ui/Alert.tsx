import * as React from "react";

import { cn } from "@/lib/utils";

function Alert({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & { variant?: "default" | "destructive" }) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(
        "group/alert relative grid w-full grid-cols-1 items-start gap-1 rounded-lg border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>[data-slot=alert-action]]:grid-cols-[1fr_calc(var(--spacing)*4)] has-[>svg]:has-[>[data-slot=alert-action]]:grid-cols-[calc(var(--spacing)*4)_1fr_calc(var(--spacing)*4)]",
        variant === "destructive"
          ? "border-destructive/50 text-destructive [&>svg]:text-destructive"
          : "bg-card text-card-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Alert };
