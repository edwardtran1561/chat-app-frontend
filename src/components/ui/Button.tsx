import { cn } from "@/utils/tailwind";
import type { ElementType } from "react";


type ButtonVariants = "primary" | "secondary" | "outlined";
type ButtonProps<T extends React.ElementType> = {
  as?: T;
  variant?: ButtonVariants;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<T>;

const getButtonClass = (variant: ButtonVariants): string => {
  let classes = "px-3 py-2 rounded-lg transition cursor-pointer";
  switch (variant) {
    case "outlined":
      return cn(classes, "border border-gray-600 hover:bg-gray-600 text-gray-600 hover:text-white")
    case "secondary":
      return cn(classes, "bg-gray-600 hover:bg-gray-700 text-white");
    default:
      return cn(classes, "bg-indigo-600 hover:bg-indigo-700 text-white");
  }
}

const Button = <T extends ElementType = 'button'>({ className, children, as, variant = "primary", ...props }: ButtonProps<T>) => {
  const Component = as || "button";
  return (
    <Component className={cn(getButtonClass(variant), className)} {...props}>{children}</Component>
  )
}

export default Button
