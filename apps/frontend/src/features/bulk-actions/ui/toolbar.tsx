import { useTranslation } from 'react-i18next'

import { ActionButtons, type ActionProps } from './action-buttons'
import { SearchInput, type SearchProps } from './search-input'

export const UsersToolbar = ({ search, ...actions }: ActionProps & { search: SearchProps }) => {
  const { t } = useTranslation()
  const { items, limit } = actions.selection
  return (
    <>
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 bg-background pb-4 pt-1">
        <SearchInput {...search} />
        <ActionButtons {...actions} />
        <span
          aria-live="polite"
          className="text-xs tabular-nums text-muted-foreground max-md:w-full md:-order-1"
        >
          {t('selected', { count: items.size })}
        </span>
      </div>
      {limit !== undefined && (
        <p role="status" className="px-4 pb-4 text-sm text-muted-foreground">
          {t('selectionLimit', { limit })}
        </p>
      )}
    </>
  )
}
