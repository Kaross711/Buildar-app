'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Home, Box, FolderKanban, BarChart3, Settings, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DashboardNavProps {
    user: any
}

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Projecten', href: '/projects', icon: FolderKanban },
    { name: 'Modellen', href: '/models', icon: Box },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Instellingen', href: '/settings', icon: Settings },
]

export function DashboardNav({ user }: DashboardNavProps) {
    const pathname = usePathname()
    const router = useRouter()

    const handleLogout = async () => {
        const supabase = createClient()
        await supabase.auth.signOut()
        router.push('/login')
        router.refresh()
    }

    return (
        <div className="w-64 border-r bg-muted/40 p-6 flex flex-col">
            {/* Logo */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold">BuildAR</h2>
                {user?.company && (
                    <p className="text-sm text-muted-foreground mt-1">
                        {user.company.name}
                    </p>
                )}
            </div>

            {/* Navigation */}
            <nav className="space-y-2 flex-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href
                    const Icon = item.icon

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            {/* User info & Logout */}
            <div className="border-t pt-4 space-y-4">
                <div className="px-3">
                    <p className="text-sm font-medium">{user?.full_name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                    {user?.role && (
                        <p className="text-xs text-muted-foreground mt-1">
                            {user.role.name}
                        </p>
                    )}
                </div>
                <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={handleLogout}
                >
                    <LogOut className="h-4 w-4 mr-2" />
                    Uitloggen
                </Button>
            </div>
        </div>
    )
}