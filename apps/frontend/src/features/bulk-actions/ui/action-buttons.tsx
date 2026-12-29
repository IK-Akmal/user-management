import { BrushCleaning, Lock, LockOpen, Trash2 } from 'lucide-react'
import { Tooltip } from 'radix-ui'
import { useTranslation } from 'react-i18next'

import type { Operation } from '@/entities/user'
import { Button } from '@/shared/ui/button'
import { TooltipContent } from '@/shared/ui/tooltip'

import type { Selection } from '../hooks/useSelection'

const tools = [
  ['block', Lock, 'default'],
  ['unblock', LockOpen, 'outline'],
  ['remove', Trash2, 'danger'],
  ['purge', BrushCleaning, 'danger'],
] as const

export type ActionProps = {
  selection: Selection
  locked: boolean
  run: (action: Operation) => void
}

export const ActionButtons = ({ selection, locked, run }: ActionProps) => {
  const { t } = useTranslation()
  return (
    <Tooltip.Provider delayDuration={200}>
      <div className="flex gap-2 max-[360px]:gap-1" role="group" aria-label={t('actions')}>
        {tools.map(([action, Icon, variant]) => (
          <Tooltip.Root key={action}>
            <Tooltip.Trigger asChild>
              <Button
                variant={variant}
                aria-label={t(action)}
                disabled={locked || !selection.available[action]}
                onClick={() => run(action)}
                size={action === 'block' ? 'default' : 'icon'}
              >
                <Icon />
                {action === 'block' && t(action)}
              </Button>
            </Tooltip.Trigger>
            <TooltipContent>{t(action)}</TooltipContent>
          </Tooltip.Root>
        ))}
      </div>
    </Tooltip.Provider>
  )
}
