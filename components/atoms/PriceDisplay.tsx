import { cn } from '@/lib/utils'

interface PriceDisplayProps {
  amount: number
  currency?: string
  originalAmount?: number
  period?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function PriceDisplay({
  amount,
  currency = 'USD',
  originalAmount,
  period,
  size = 'md',
  className
}: PriceDisplayProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl'
  }

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className={cn('flex items-baseline space-x-2', className)}>
      <span className={cn('font-bold text-primary', sizeClasses[size])}>
        {formatPrice(amount)}
      </span>
      {period && (
        <span className="text-muted-foreground text-sm">
          /{period}
        </span>
      )}
      {originalAmount && originalAmount > amount && (
        <span className="text-muted-foreground line-through text-sm">
          {formatPrice(originalAmount)}
        </span>
      )}
    </div>
  )
}
