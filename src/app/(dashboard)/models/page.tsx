import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Box, Package } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

export default async function ModelsPage() {
    const supabase = await createClient()

    // Get all models
    const { data: models } = await supabase
        .from('models')
        .select(`
      *,
      uploaded_by:users(full_name)
    `)
        .eq('is_active', true)
        .order('created_at', { ascending: false })

    // Get counts by category
    const fences = models?.filter(m => m.category === 'fence') || []
    const gates = models?.filter(m => m.category === 'gate') || []
    const posts = models?.filter(m => m.category === 'post') || []

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">3D Modellen</h1>
                    <p className="text-muted-foreground mt-2">
                        Beheer uw 3D hekmodellen bibliotheek
                    </p>
                </div>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Model
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Totaal Modellen</CardDescription>
                        <CardTitle className="text-3xl">{models?.length || 0}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Hekken</CardDescription>
                        <CardTitle className="text-3xl">{fences.length}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Poorten</CardDescription>
                        <CardTitle className="text-3xl">{gates.length}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Palen</CardDescription>
                        <CardTitle className="text-3xl">{posts.length}</CardTitle>
                    </CardHeader>
                </Card>
            </div>

            {/* Models Grid */}
            <Card>
                <CardHeader>
                    <CardTitle>Model Bibliotheek</CardTitle>
                    <CardDescription>Al uw beschikbare 3D modellen</CardDescription>
                </CardHeader>
                <CardContent>
                    {models && models.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {models.map((model) => (
                                <div
                                    key={model.id}
                                    className="border rounded-lg p-4 hover:shadow-md transition cursor-pointer"
                                >
                                    {/* Thumbnail placeholder */}
                                    <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                                        {model.thumbnail_url ? (
                                            <img
                                                src={model.thumbnail_url}
                                                alt={model.name}
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        ) : (
                                            <Package className="h-12 w-12 text-muted-foreground" />
                                        )}
                                    </div>

                                    {/* Model Info */}
                                    <div className="space-y-2">
                                        <h3 className="font-semibold line-clamp-1">{model.name}</h3>

                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="px-2 py-1 bg-muted rounded capitalize">
                        {model.category || 'Algemeen'}
                      </span>
                                            <span className="px-2 py-1 bg-muted rounded uppercase">
                        {model.file_format}
                      </span>
                                        </div>

                                        {model.description && (
                                            <p className="text-sm text-muted-foreground line-clamp-2">
                                                {model.description}
                                            </p>
                                        )}

                                        <div className="pt-2 border-t">
                                            <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {model.material && (
                              <span className="capitalize">{model.material}</span>
                          )}
                            {model.material && model.color && ' • '}
                            {model.color && (
                                <span className="capitalize">{model.color}</span>
                            )}
                        </span>
                                                {model.price_per_meter && (
                                                    <span className="font-semibold text-sm">
                            {formatCurrency(model.price_per_meter)}/m
                          </span>
                                                )}
                                            </div>
                                            {model.height_cm && (
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    Hoogte: {model.height_cm}cm
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <Box className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="font-semibold mb-2">Nog geen modellen</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Upload uw eerste 3D model om te beginnen
                            </p>
                            <Button>
                                <Plus className="h-4 w-4 mr-2" />
                                Upload Model
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}