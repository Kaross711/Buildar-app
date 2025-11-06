import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const supabase = await createClient()
  
  // Check if user is authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Redirect authenticated users to dashboard
  if (user) {
    redirect('/dashboard')
  }

  // Test database connection
  const { data: companies, error } = await supabase
    .from('companies')
    .select('id, name, email')
    .limit(1)
    .single()

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-24">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          BuildAR
        </h1>
        <p className="text-xl text-muted-foreground">
          3D & AR Hekvisualisatie Platform
        </p>

        <div className="mt-8 p-6 bg-muted rounded-lg">
          <h2 className="text-lg font-semibold mb-2">
            Database Status
          </h2>
          {error ? (
            <p className="text-destructive">❌ Error: {error.message}</p>
          ) : companies ? (
            <div className="text-left">
              <p className="text-green-600 font-medium">✅ Connected</p>
              <pre className="mt-2 p-4 bg-background rounded text-sm overflow-auto">
                {JSON.stringify(companies, null, 2)}
              </pre>
            </div>
          ) : (
            <p className="text-muted-foreground">No data found</p>
          )}
        </div>

        <div className="flex gap-4 justify-center">
          <a
            href="/login"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition"
          >
            Inloggen
          </a>
        </div>
      </div>
    </main>
  )
}
