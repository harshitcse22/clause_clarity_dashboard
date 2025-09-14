import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  {
    variants,
        outline,
      },
      size,
        sm,
        lg,
      },
    },
    defaultVariants,
      size,
    },
  },
);

const Toggle = React.forwardRef<
  React.ElementRef,
  React.ComponentPropsWithoutRef & VariantProps
>(({ className, variant, size, ...props }, ref) => (
  
));

Toggle.displayName = TogglePrimitive.Root.displayName;

export { Toggle, toggleVariants };
