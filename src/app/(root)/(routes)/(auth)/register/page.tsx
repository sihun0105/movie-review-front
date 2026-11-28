import { RegisterFormProvider } from '@/components/form/auth/register/hook/register-form-context'
import { MultiStepRegisterForm } from '@/components/form/auth/register/multi-step-register-form'
import { safeAuthReturnPath } from '@/lib/auth-return-path'

interface PageProps {
  searchParams?: { callbackUrl?: string | string[] }
}

const Page = ({ searchParams }: PageProps) => {
  const rawCallback = searchParams?.callbackUrl
  const callbackUrl = safeAuthReturnPath(typeof rawCallback === 'string' ? rawCallback : null)
  return (
    <RegisterFormProvider>
      <MultiStepRegisterForm callbackUrl={callbackUrl} />
    </RegisterFormProvider>
  )
}

export default Page
