import { type ControllerFieldState } from 'react-hook-form'

type FieldProps = {
  fieldState: ControllerFieldState;
  name: string;
  label?: string;
  children: React.ReactNode;
}

const Field = ({ fieldState, label, children, name }: FieldProps) => {
  return (
    <div className="py-2 flex flex-col">
      {label && <label htmlFor={name} className='mb-1 text-xs text-gray-700'>{label}</label>}
      {children}
      {fieldState.invalid && <div className='text-red-400 p-2 rounded-lg text-xs mt-2 bg-red-100 border border-red-200'>
        {fieldState.error?.message}
      </div>}
    </div>
  )
}

export default Field
