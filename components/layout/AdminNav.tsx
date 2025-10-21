'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Hotel,
  Car,
  Package,
  Users,
  MapPin,
  Calendar,
  Settings,
  LogOut
} from 'lucide-react'

const adminNavItems = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'Hotels',
    href: '/admin/hotels',
    icon: Hotel,
  },
  {
    title: 'Cabs',
    href: '/admin/cabs',
    icon: Car,
  },
  {
    title: 'Packages',
    href: '/admin/packages',
    icon: Package,
  },
  {
    title: 'Travel Agents',
    href: '/admin/agents',
    icon: Users,
  },
  {
    title: 'Destinations',
    href: '/admin/destinations',
    icon: MapPin,
  },
  {
    title: 'Bookings',
    href: '/admin/bookings',
    icon: Calendar,
  },
  {
    title: 'Settings',
    href: '/admin/settings',
    icon: Settings,
  },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="bg-white border-r border-slate-200 min-h-screen w-64 p-4">
      <div className="space-y-2">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900">Admin Panel</h2>
          <p className="text-sm text-slate-600">Tour Management System</p>
        </div>

        <div className="space-y-1">
          {adminNavItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                )}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.title}</span>
              </Link>
            )
          })}
        </div>

        <div className="pt-8 border-t border-slate-200">
          <Link
            href="/agent"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <Users className="h-4 w-4" />
            <span>Agent Dashboard</span>
          </Link>

          <button className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors w-full">
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
