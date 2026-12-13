import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/*
 * Every call to action on the site is a link, so pages use `buttonVariants`
 * on an <a> or a <Link> and keep it a server-rendered anchor. Every button
 * is square (ADR-0011). `default` is the one action a reader can take,
 * filled in the red pen with white type; `outline` is an ink edge on the
 * paper, for the header's trial and the menu button; `paper` is the white
 * button with ink type that sits on the closing pen block.
 */
const buttonStyles = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-medium whitespace-nowrap no-underline transition-[background-color,color,border-color] duration-150 ease-settle select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg:not([class*='size-'])]:size-[1.05em]",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover hover:[&_svg]:translate-x-0.5",
        outline:
          "border-foreground bg-background text-foreground hover:bg-foreground hover:text-background aria-expanded:bg-foreground aria-expanded:text-background",
        paper:
          "bg-paper text-ink hover:bg-ink hover:text-paper hover:[&_svg]:translate-x-0.5",
      },
      size: {
        default: "h-11 gap-2 px-5 text-note",
        sm: "h-10 gap-1.5 px-4 text-note",
        lg: "h-14 gap-3 px-7 text-body",
        "icon-sm": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/* The variant classes, merged, so a variant's border or colour replaces the
 * base one on a plain anchor exactly as it does inside <Button>. */
function buttonVariants(props?: VariantProps<typeof buttonStyles>) {
  return cn(buttonStyles(props))
}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonStyles>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
