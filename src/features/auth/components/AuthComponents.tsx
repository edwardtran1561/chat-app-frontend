import { cn } from "@/utils/tailwind"

type AuthFormProps = React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement>;

export const AuthForm = ({ className, ...props }: AuthFormProps) => {
  return (
    <form className={cn("bg-white w-lg border border-gray-100 p-10 rounded-2xl shadow flex flex-col gap-4", className)} {...props}>{props.children}</form>
  )
}

type AuthHeaderProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>;
export const AuthHeader = ({ className, ...props }: AuthHeaderProps) => {
  return <h1 className={cn("mb-5 text-2xl font-bold text-center", className)} {...props}>{props.children}</h1>
}

