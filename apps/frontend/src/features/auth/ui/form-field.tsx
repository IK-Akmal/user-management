import type { ComponentProps } from 'react'

import { useDisclosure } from '@mantine/hooks'
import { Eye, EyeOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/shared/ui/button'
import { Field, FieldError, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'

type FieldProps = ComponentProps<'input'> & {
  name: string
  label: string
  error?: string
}

export const FormField = ({ name, label, error, type = 'text', ...props }: FieldProps) => {
  const { t } = useTranslation()
  const [visible, { toggle }] = useDisclosure()
  const password = type === 'password'
  const Visibility = visible ? EyeOff : Eye

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <div className="relative flex items-center">
        <Input
          {...props}
          id={name}
          name={name}
          type={password && visible ? 'text' : type}
          className={password ? 'pr-10' : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? name + '-error' : undefined}
        />
        {password && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0"
            aria-label={t(visible ? 'hide' : 'show')}
            onClick={toggle}
          >
            <Visibility />
          </Button>
        )}
      </div>
      <FieldError id={name + '-error'}>{error && t(error)}</FieldError>
    </Field>
  )
}
