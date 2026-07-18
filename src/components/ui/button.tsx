import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "font-mono inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-[0.8125rem] font-medium uppercase tracking-[0.04em] outline-none select-none disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        primary: "btn-primary",
        "secondary-paper": "btn-secondary-paper",
        "secondary-ink": "btn-secondary-ink",
        "ghost-paper": "text-paper-ink-soft transition-colors duration-150 hover:text-paper-ink",
        "ghost-ink": "text-ink-paper-soft transition-colors duration-150 hover:text-ink-paper",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "primary",
  size = "default",
  nativeButton,
  render,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      nativeButton={nativeButton ?? (render != null ? false : true)}
      render={render}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
