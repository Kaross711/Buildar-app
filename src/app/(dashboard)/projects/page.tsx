import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, FolderKanban } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

export default async function ProjectsPage() {
    const supabase = await createClient()

    // Get all projects
    const { data: projects } = await supabase
        .from('projects')
        .select(`
      *,
      created_by:users(full_name)
    `)
        .order('created_at', { ascending: false })

    // Get projects by status
    const draftProjects = projects?.filter(p => p.status === 'draft') || []
    const inProgressProjects = projects?.filter(p => p.status === 'in_progress') || []
    const completedProjects = projects?.filter(p => p.status === 'completed') || []

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Projecten</h1>
                    <p className="text-muted-foreground mt-2">
                        Beheer al uw hekvisualisatie projecten
                    </p>
                </div>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nieuw Project
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Totaal</CardDescription>
                        <CardTitle className="text-3xl">{projects?.length || 0}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Concept</CardDescription>
                        <CardTitle className="text-3xl">{draftProjects.length}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>In Uitvoering</CardDescription>
                        <CardTitle className="text-3xl">{inProgressProjects.length}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Afgerond</CardDescription>
                        <CardTitle className="text-3xl">{completedProjects.length}</CardTitle>
                    </CardHeader>
                </Card>
            </div>

            {/* Projects List */}
            <Card>
                <CardHeader>
                    <CardTitle>Alle Projecten</CardTitle>
                    <CardDescription>Overzicht van al uw projecten</CardDescription>
                </CardHeader>
                <CardContent>
                    {projects && projects.length > 0 ? (
                        <div className="space-y-4">
                            {projects.map((project) => (
                                <Link
                                    key={project.id}
                                    href={`/dashboard/projects/${project.id}`}
                                    className="block"
                                >
                                    <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition cursor-pointer">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                                <FolderKanban className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold">{project.title}</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    {project.client_name || 'Geen klant'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            project.status === 'completed' ? 'bg-green-100 text-green-700' :
                                project.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                                    'bg-gray-100 text-gray-700'
                        }`}>
                          {project.status === 'draft' && 'Concept'}
                            {project.status === 'in_progress' && 'In Uitvoering'}
                            {project.status === 'completed' && 'Afgerond'}
                            {project.status === 'archived' && 'Gearchiveerd'}
                        </span>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                {formatDate(project.created_at)}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <FolderKanban className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="font-semibold mb-2">Nog geen projecten</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Begin met het aanmaken van uw eerste project
                            </p>
                            <Button>
                                <Plus className="h-4 w-4 mr-2" />
                                Nieuw Project
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}