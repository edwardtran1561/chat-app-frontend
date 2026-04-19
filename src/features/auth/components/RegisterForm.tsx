import { Controller, useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod';
import { passwordValidation } from "@/utils/zod";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import { Link } from "react-router";
import Button from "@/components/ui/Button";
import { AuthForm, AuthHeader } from "./AuthComponents";

const registerSchema = z.object({
  firstName: z.string({
    message: "Please enter the valid first name"
  }).nonempty(),
  lastName: z.string({
    message: "Please enter the valid last name"
  }).nonempty(),
  email: z.email({
    message: "Please enter the valid email address"
  }).nonempty({
    message: "Email is required"
  }),
  password: passwordValidation,
  rePassword: passwordValidation,
})

const RegisterForm = () => {
  const { control, handleSubmit } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = (data: z.infer<typeof registerSchema>) => {
    console.log(data);
  }

  return (
    <AuthForm autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
      <AuthHeader>Sign Up</AuthHeader>
      <div className="grid grid-cols-2 gap-4">
        <Controller name="firstName" control={control} render={({ field, fieldState }) => {
          return <Field name={field.name} fieldState={fieldState} label="First name">
            <Input {...field} placeholder="Enter your first name..." type="text" id={field.name} />
          </Field>
        }} />
        <Controller name="lastName" control={control} render={({ field, fieldState }) => {
          return <Field name={field.name} fieldState={fieldState} label="Last name">
            <Input {...field} placeholder="Enter your last name..." type="text" id={field.name} />
          </Field>
        }} />

      </div>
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
      <Controller name="rePassword" control={control} render={({ field, fieldState }) => {
        return <Field name={field.name} fieldState={fieldState} label="Confirm Password">
          <Input {...field} placeholder="Re-Enter your password..." type="password" id={field.name} />
        </Field>
      }} />
      <Button type="submit">Register</Button>
      <div className="mt-5 flex flex-col gap-4">
        <div className="relative text-center">
          <span className="relative z-15 bg-white mx-auto px-3 text-gray-600">Already have account ?</span>
          <div className="absolute bg-gray-300 w-full h-px z-10 top-[50%] -translate-y-[50%]" />
        </div>
        <Button as={Link} to="/auth/login" className="w-full text-center" variant="secondary">Sign In Now</Button>
      </div>
    </AuthForm>
  )
}

export default RegisterForm;

