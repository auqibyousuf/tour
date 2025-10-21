import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface IconButtonProps {
  icon: LucideIcon
  onClick?: () => void
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  className?: string
  'aria-label'?: string
}

export function IconButton({
  icon: Icon,
  onClick,
  variant = 'ghost',
  size = 'icon',
  className,
  'aria-label': ariaLabel,
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={cn(className)}
      aria-label={ariaLabel}
      {...props}
    >
      <Icon className="h-4 w-4" />
    </Button>
  )
}
