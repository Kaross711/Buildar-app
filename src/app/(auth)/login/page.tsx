import { LoginForm } from '@/components/auth/login-form'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">BuildAR</h1>
          <p className="text-muted-foreground mt-2">
            Log in op uw account
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
