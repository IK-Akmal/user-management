import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useSubmit } from 'react-router'

import { Button } from '@/shared/ui/button'
import { FieldGroup } from '@/shared/ui/field'

import { FormField } from './form-field'

const required = { required: 'required' }
const textField = { ...required, setValueAs: (value: string) => value.trim() }
const emailPattern = { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'invalidEmail' }

type Fields = { name?: string; email: string; password: string }

type FormProps = { signup: boolean; busy: boolean }

export const AuthForm = ({ signup, busy }: FormProps) => {
  const { t } = useTranslation()
  const submit = useSubmit()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Fields>()

  const submitLabel = t(signup ? 'create' : 'signIn')
  const onSubmit = handleSubmit((fields) =>
    submit(fields, { encType: 'application/json', method: 'post', replace: true }),
  )

  return (
    <form noValidate onSubmit={onSubmit}>
      <FieldGroup>
        {signup && (
          <FormField
            label={t('fullName')}
            placeholder={t('nameHint')}
            autoComplete="name"
            error={errors.name?.message}
            {...register('name', textField)}
          />
        )}
        <FormField
          label={t('emailAddress')}
          placeholder={t('emailHint')}
          type="email"
          spellCheck={false}
          autoComplete="email"
          error={errors.email?.message}
          {...register('email', { ...textField, pattern: emailPattern })}
        />
        <FormField
          label={t('password')}
          placeholder={t(signup ? 'newPasswordHint' : 'passwordHint')}
          type="password"
          autoComplete={signup ? 'new-password' : 'current-password'}
          error={errors.password?.message}
          {...register('password', required)}
        />

        <Button size="lg" type="submit" disabled={busy} aria-busy={busy}>
          {busy ? t('loading') : submitLabel}
        </Button>
      </FieldGroup>
    </form>
  )
}
