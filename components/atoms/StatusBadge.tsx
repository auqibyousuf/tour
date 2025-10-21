import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: 'available' | 'booked' | 'pending' | 'cancelled' | 'confirmed'
  className?: string
}

const statusConfig = {
  available: { variant: 'default' as const, label: 'Available' },
  booked: { variant: 'secondary' as const, label: 'Booked' },
  pending: { variant: 'outline' as const, label: 'Pending' },
  cancelled: { variant: 'destructive' as const, label: 'Cancelled' },
  confirmed: { variant: 'default' as const, label: 'Confirmed' },
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <Badge
      variant={config.variant}
      className={cn(className)}
    >
      {config.label}
    </Badge>
  )
}
