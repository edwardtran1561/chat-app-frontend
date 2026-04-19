import { cn } from "@/utils/tailwind";
type InputProps = React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

const Input = ({ className, ...props }: InputProps) => {
  return (
    <input className={cn(className, "py-2 px-3 border border-gray-200 rounded-lg bg-gray-100 text-xs")} {...props} />
  )
}

export default Input
