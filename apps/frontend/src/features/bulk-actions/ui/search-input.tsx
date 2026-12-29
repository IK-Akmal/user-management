import { RefreshCw, Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'

export type SearchProps = {
  value: string
  onChange: (value: string) => void
  disabled: boolean
  refresh: () => void
  refreshing: boolean
}

export const SearchInput = ({ value, onChange, disabled, refresh, refreshing }: SearchProps) => {
  const { t } = useTranslation()
  return (
    <div className="mr-auto flex w-full gap-2 md:flex-1 md:max-w-sm md:order-first">
      <div className="relative min-w-0 flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <Input
          className="h-9 pl-9"
          type="search"
          name="search"
          autoComplete="off"
          value={value}
          disabled={disabled}
          aria-label={t('search')}
          placeholder={t('search')}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
      <Button
        variant="outline"
        size="icon"
        disabled={refreshing}
        onClick={refresh}
        aria-label={t('refresh')}
        title={t('refresh')}
      >
        <RefreshCw />
      </Button>
    </div>
  )
}
