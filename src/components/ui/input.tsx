import * as React from "react"
import { cn } from "cn"

/** TARWOT input base — exact sizing/colours come from the caller's token classes. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "min-w-0 bg-transparent outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
