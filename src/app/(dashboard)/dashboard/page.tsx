import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate } from '@/lib/utils'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Get user data
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  // Get user with company
  const { data: userData } = await supabase
    .from('users')
    .select(`
      *,
      company:companies(*)
    `)
    .eq('id', user.id)
    .single()

  // Get recent projects
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  // Get models count
  const { count: modelsCount } = await supabase
    .from('models')
    .select('*', { count: 'exact', head: true })

  // Get visualizations count
  const { count: visualizationsCount } = await supabase
    .from('visualizations')
    .select('*', { count: 'exact', head: true })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Welkom, {userData?.full_name}
        </h1>
        <p className="text-muted-foreground mt-2">
          {userData?.company?.name}
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Projecten</CardTitle>
            <CardDescription>Totaal aantal projecten</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{projects?.length || 0}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3D Modellen</CardTitle>
            <CardDescription>Beschikbare modellen</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{modelsCount || 0}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Visualisaties</CardTitle>
            <CardDescription>Totaal aantal plaatsingen</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{visualizationsCount || 0}</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Projects */}
      <Card>
        <CardHeader>
          <CardTitle>Recente Projecten</CardTitle>
          <CardDescription>Uw laatst aangemaakte projecten</CardDescription>
        </CardHeader>
        <CardContent>
          {projects && projects.length > 0 ? (
            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div>
                    <h3 className="font-medium">{project.title}</h3>
                    {project.client_name && (
                      <p className="text-sm text-muted-foreground">
                        {project.client_name}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm capitalize">{project.status}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(project.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">Nog geen projecten aangemaakt</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
