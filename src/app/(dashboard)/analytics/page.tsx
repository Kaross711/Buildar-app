import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, Users, FolderKanban, Box } from 'lucide-react'

export default async function AnalyticsPage() {
    const supabase = await createClient()

    // Get last 30 days analytics
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const { data: analytics } = await supabase
        .from('analytics')
        .select('*')
        .gte('date', thirtyDaysAgo.toISOString().split('T')[0])
        .order('date', { ascending: false })

    // Calculate totals
    const totalProjects = analytics?.reduce((sum, a) => sum + a.projects_created, 0) || 0
    const totalVisualizations = analytics?.reduce((sum, a) => sum + a.visualizations_created, 0) || 0
    const totalModels = analytics?.reduce((sum, a) => sum + a.models_uploaded, 0) || 0
    const totalLogins = analytics?.reduce((sum, a) => sum + a.total_login_count, 0) || 0
    const avgEngagement = analytics?.length
        ? (analytics.reduce((sum, a) => sum + a.engagement_score, 0) / analytics.length).toFixed(1)
        : 0

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Analytics</h1>
                <p className="text-muted-foreground mt-2">
                    Inzicht in uw platform gebruik (laatste 30 dagen)
                </p>
            </div>

            {/* Main Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                            Projecten Aangemaakt
                        </CardTitle>
                        <FolderKanban className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalProjects}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Laatste 30 dagen
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                            Visualisaties
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalVisualizations}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            3D plaatsingen gemaakt
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                            Modellen Geüpload
                        </CardTitle>
                        <Box className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalModels}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Nieuwe 3D modellen
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                            Engagement Score
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{avgEngagement}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Gemiddelde score
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Activity Stats */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Gebruikersactiviteit</CardTitle>
                        <CardDescription>Login statistieken</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Totaal logins</span>
                                <span className="font-semibold">{totalLogins}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Gemiddeld per dag</span>
                                <span className="font-semibold">
                  {analytics?.length ? Math.round(totalLogins / analytics.length) : 0}
                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Platform Gebruik</CardTitle>
                        <CardDescription>Activiteiten overzicht</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Projecten gedeeld</span>
                                <span className="font-semibold">
                  {analytics?.reduce((sum, a) => sum + a.projects_shared, 0) || 0}
                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Actieve gebruikers</span>
                                <span className="font-semibold">
                  {Math.max(...(analytics?.map(a => a.active_users) || [0]))}
                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity Timeline */}
            <Card>
                <CardHeader>
                    <CardTitle>Recente Activiteit</CardTitle>
                    <CardDescription>Laatste 7 dagen</CardDescription>
                </CardHeader>
                <CardContent>
                    {analytics && analytics.length > 0 ? (
                        <div className="space-y-4">
                            {analytics.slice(0, 7).map((day) => (
                                <div key={day.date} className="flex items-center justify-between pb-4 border-b last:border-0">
                                    <div>
                                        <p className="font-medium">
                                            {new Date(day.date).toLocaleDateString('nl-NL', {
                                                weekday: 'long',
                                                day: 'numeric',
                                                month: 'long'
                                            })}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {day.projects_created} projecten • {day.visualizations_created} visualisaties
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium">Score: {day.engagement_score}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {day.active_users} actieve users
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">
                            Nog geen analytics data beschikbaar
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}