import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Building2, User, CreditCard, Bell } from 'lucide-react'

export default async function SettingsPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) return null

    // Get user data with company
    const { data: userData } = await supabase
        .from('users')
        .select(`
      *,
      company:companies(*),
      role:roles(*)
    `)
        .eq('id', user.id)
        .single()

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Instellingen</h1>
                <p className="text-muted-foreground mt-2">
                    Beheer uw account en bedrijfsinstellingen
                </p>
            </div>

            <div className="grid gap-6">
                {/* Company Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Building2 className="h-5 w-5" />
                            <CardTitle>Bedrijfsinformatie</CardTitle>
                        </div>
                        <CardDescription>
                            Beheer uw bedrijfsgegevens en logo
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="text-sm font-medium">Bedrijfsnaam</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.company?.name}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium">E-mailadres</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.company?.email}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Telefoonnummer</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.company?.phone || 'Niet ingevuld'}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Plaats</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.company?.city || 'Niet ingevuld'}
                                </p>
                            </div>
                        </div>
                        {userData?.role?.can_manage_company && (
                            <Button variant="outline" disabled>
                                Bedrijfsgegevens Bewerken
                            </Button>
                        )}
                    </CardContent>
                </Card>

                {/* User Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            <CardTitle>Persoonlijke Gegevens</CardTitle>
                        </div>
                        <CardDescription>
                            Uw accountinformatie en voorkeuren
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="text-sm font-medium">Volledige naam</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.full_name}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium">E-mailadres</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.email}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Telefoonnummer</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.phone || 'Niet ingevuld'}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Rol</label>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {userData?.role?.name}
                                </p>
                            </div>
                        </div>
                        <Button variant="outline" disabled>
                            Profiel Bewerken
                        </Button>
                    </CardContent>
                </Card>

                {/* Subscription */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5" />
                            <CardTitle>Abonnement</CardTitle>
                        </div>
                        <CardDescription>
                            Beheer uw abonnement en facturatie
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-medium">
                                    {userData?.company?.subscription_status === 'trial' ? 'Proefperiode' :
                                        userData?.company?.subscription_status === 'active' ? 'Actief Abonnement' :
                                            'Geen Actief Abonnement'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {userData?.company?.subscription_status === 'trial' && userData?.company?.trial_ends_at && (
                                        `Eindigt op ${new Date(userData.company.trial_ends_at).toLocaleDateString('nl-NL')}`
                                    )}
                                    {userData?.company?.subscription_status === 'active' && 'Maandelijks abonnement'}
                                </p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                userData?.company?.subscription_status === 'active' ? 'bg-green-100 text-green-700' :
                                    userData?.company?.subscription_status === 'trial' ? 'bg-blue-100 text-blue-700' :
                                        'bg-gray-100 text-gray-700'
                            }`}>
                {userData?.company?.subscription_status === 'trial' ? 'Trial' :
                    userData?.company?.subscription_status === 'active' ? 'Actief' : 'Inactief'}
              </span>
                        </div>

                        {userData?.company?.trial_activated && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                <span>Trial geactiveerd: {userData.company.projects_created_count} projecten aangemaakt</span>
                            </div>
                        )}

                        {userData?.role?.can_manage_billing && (
                            <div className="space-x-2">
                                <Button variant="outline" disabled>
                                    Betalingsgegevens Beheren
                                </Button>
                                <Button variant="outline" disabled>
                                    Facturen Bekijken
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Notifications */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Bell className="h-5 w-5" />
                            <CardTitle>Notificaties</CardTitle>
                        </div>
                        <CardDescription>
                            Beheer uw notificatie voorkeuren
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">E-mail notificaties</p>
                                    <p className="text-sm text-muted-foreground">
                                        Ontvang updates over uw projecten
                                    </p>
                                </div>
                                <Button variant="outline" size="sm" disabled>
                                    Ingeschakeld
                                </Button>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Project updates</p>
                                    <p className="text-sm text-muted-foreground">
                                        Meldingen bij nieuwe visualisaties
                                    </p>
                                </div>
                                <Button variant="outline" size="sm" disabled>
                                    Ingeschakeld
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Permissions Info */}
                {userData?.role && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Uw Rechten</CardTitle>
                            <CardDescription>
                                Wat u wel en niet kunt doen met uw rol: {userData.role.name}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-2 md:grid-cols-2">
                                {userData.role.can_manage_company && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Bedrijf beheren</span>
                                    </div>
                                )}
                                {userData.role.can_manage_users && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Gebruikers beheren</span>
                                    </div>
                                )}
                                {userData.role.can_create_projects && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Projecten aanmaken</span>
                                    </div>
                                )}
                                {userData.role.can_edit_projects && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Projecten bewerken</span>
                                    </div>
                                )}
                                {userData.role.can_delete_projects && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Projecten verwijderen</span>
                                    </div>
                                )}
                                {userData.role.can_upload_models && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Modellen uploaden</span>
                                    </div>
                                )}
                                {userData.role.can_view_analytics && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Analytics bekijken</span>
                                    </div>
                                )}
                                {userData.role.can_manage_billing && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span>Facturatie beheren</span>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    )
}