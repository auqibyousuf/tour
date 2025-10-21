import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PriceDisplay } from '@/components/atoms/PriceDisplay'
import { StatusBadge } from '@/components/atoms/StatusBadge'
import { Star, MapPin, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  title: string
  description: string
  price: number
  originalPrice?: number
  rating?: number
  location?: string
  duration?: string
  status?: 'available' | 'booked' | 'pending' | 'cancelled' | 'confirmed'
  image?: string
  onBook?: () => void
  onViewDetails?: () => void
  className?: string
}

export function ServiceCard({
  title,
  description,
  price,
  originalPrice,
  rating,
  location,
  duration,
  status = 'available',
  image,
  onBook,
  onViewDetails,
  className
}: ServiceCardProps) {
  return (
    <Card className={cn("group hover:shadow-lg transition-all duration-300 hover:-translate-y-1", className)}>
      {image && (
        <div className="aspect-video overflow-hidden rounded-t-lg">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold line-clamp-2">{title}</CardTitle>
          <StatusBadge status={status} />
        </div>

        {rating && (
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{rating}</span>
            <span className="text-sm text-muted-foreground">(4.8)</span>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-muted-foreground text-sm line-clamp-2">{description}</p>

        <div className="space-y-2">
          {location && (
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          )}
          {duration && (
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <PriceDisplay
            amount={price}
            originalAmount={originalPrice}
            size="lg"
          />
        </div>
      </CardContent>

      <CardFooter className="flex space-x-2">
        <Button
          variant="outline"
          onClick={onViewDetails}
          className="flex-1"
        >
          View Details
        </Button>
        <Button
          onClick={onBook}
          disabled={status !== 'available'}
          className="flex-1"
        >
          {status === 'available' ? 'Book Now' : 'Unavailable'}
        </Button>
      </CardFooter>
    </Card>
  )
}
