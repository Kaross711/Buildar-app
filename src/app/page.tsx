import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function Home() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (user) {
        redirect('/dashboard')
    }

    const { data: companies, error } = await supabase
        .from('companies')
        .select('id, name, email')
        .limit(1)

    const company = companies?.[0]

    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-24">
            <div className="max-w-2xl w-full space-y-8 text-center">
                <h1 className="text-5xl font-bold tracking-tight">BuildAR</h1>
                <p className="text-xl text-muted-foreground">
                    3D & AR Hekvisualisatie Platform
                </p>

                <div className="mt-8 p-6 bg-muted rounded-lg">
                    <h2 className="text-lg font-semibold mb-2">Database Status</h2>
                    {error ? (
                        <p className="text-destructive">❌ Error: {error.message}</p>
                    ) : company ? (
                        <div className="text-left">
                            <p className="text-green-600 font-medium">✅ Connected</p>
                            <pre className="mt-2 p-4 bg-background rounded text-sm overflow-auto">
                {JSON.stringify(company, null, 2)}
              </pre>
                        </div>
                    ) : (
                        <p className="text-muted-foreground">No data found</p>
                    )}
                </div>

                <div className="flex gap-4 justify-center">
                    <Link
                        href="/login"
                        className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition"
                    >
                        Inloggen
                    </Link>
                </div>
            </div>
        </main>
    )
}
