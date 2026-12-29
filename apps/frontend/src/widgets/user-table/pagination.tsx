import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { UsersPage } from '@/entities/user'
import { Button } from '@/shared/ui/button'

type PaginationProps = {
  meta: UsersPage['meta']
  onPageChange: (page: number) => void
  busy: boolean
}

export const Pagination = ({ meta, onPageChange, busy }: PaginationProps) => {
  const { t } = useTranslation()
  const { page, totalPages, count, total } = meta
  const start = (page - 1) * count + 1
  const end = Math.min(page * count, total)

  return (
    <nav
      className="flex items-center gap-2 py-4 text-sm text-muted-foreground"
      aria-label={t('pagination')}
    >
      <span role="status" className="mr-auto">
        {busy ? t('loading') : t('range', { start, end, total })}
      </span>
      <Button
        size="sm"
        variant="outline"
        disabled={busy || page === 1}
        aria-label={t('previous')}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft />
      </Button>
      <span>
        {page} / {totalPages}
      </span>
      <Button
        size="sm"
        variant="outline"
        disabled={busy || page === totalPages}
        aria-label={t('next')}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight />
      </Button>
    </nav>
  )
}
