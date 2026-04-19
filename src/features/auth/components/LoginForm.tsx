import { Controller, useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod';
import { passwordValidation } from "@/utils/zod";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import { Link } from "react-router";
import Button from "@/components/ui/Button";
import { AuthForm, AuthHeader } from "./AuthComponents";

const loginSchema = z.object({
  email: z.email({
    message: "Invalid email"
  }).nonempty({
    message: "Email is required"
  }),
  password: passwordValidation,
  remember: z.boolean().optional()
})

const LoginForm = () => {
  const { control, handleSubmit } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    console.log(data);
  }

  return (
    <AuthForm autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
      <AuthHeader>Sign In</AuthHeader>
      <Controller name="email" control={control} render={({ field, fieldState }) => {
        return <Field name={field.name} fieldState={fieldState} label="Email">
          <Input {...field} placeholder="Enter your email..." type="email" id={field.name} />
        </Field>
      }} />
      <Controller name="password" control={control} render={({ field, fieldState }) => {
        return <Field name={field.name} fieldState={fieldState} label="Password">
          <Input {...field} placeholder="Enter your password..." type="password" id={field.name} />
        </Field>
      }} />
      <Button type="submit">Login</Button>
      <div className="mt-5 flex flex-col gap-4">
        <div className="relative text-center">
          <span className="relative z-15 bg-white mx-auto px-3 text-gray-600">Don't have account ?</span>
          <div className="absolute bg-gray-300 w-full h-px z-10 top-[50%] -translate-y-[50%]" />
        </div>
        <Button as={Link} to="/auth/register" className="w-full text-center" variant="secondary">Sign Up</Button>
      </div>
    </AuthForm>
  )
}

export default LoginForm
