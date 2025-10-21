import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { IconButton } from '@/components/atoms/IconButton'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSearch?: () => void
  onClear?: () => void
  className?: string
  showSearchButton?: boolean
  showClearButton?: boolean
}

export function SearchInput({
  placeholder = "Search...",
  value = "",
  onChange,
  onSearch,
  onClear,
  className,
  showSearchButton = true,
  showClearButton = true
}: SearchInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch()
    }
  }

  return (
    <div className={cn("relative flex items-center space-x-2", className)}>
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyPress={handleKeyPress}
          className="pl-10 pr-10"
        />
        {showClearButton && value && (
          <IconButton
            icon={X}
            onClick={onClear}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
            aria-label="Clear search"
          />
        )}
      </div>
      {showSearchButton && (
        <Button onClick={onSearch} size="sm">
          Search
        </Button>
      )}
    </div>
  )
}
