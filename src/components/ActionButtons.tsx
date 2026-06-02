import { Trash2, Heart, RotateCcw } from 'lucide-react'
import type { SwipeDecision } from '../types'

interface Props {
  onDecision: (d: SwipeDecision) => void
  onUndo: () => void
  canUndo: boolean
}

export function ActionButtons({ onDecision, onUndo, canUndo }: Props) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 24,
      padding: '16px 0',
    }}>
      <CircleButton
        onClick={() => onDecision('delete')}
        color="#f87171"
        size={64}
        aria-label="Apagar"
      >
        <Trash2 size={28} />
      </CircleButton>

      <CircleButton
        onClick={onUndo}
        color={canUndo ? '#a78bfa' : '#333'}
        size={48}
        disabled={!canUndo}
        aria-label="Desfazer"
      >
        <RotateCcw size={20} />
      </CircleButton>

      <CircleButton
        onClick={() => onDecision('keep')}
        color="#4ade80"
        size={64}
        aria-label="Manter"
      >
        <Heart size={28} />
      </CircleButton>
    </div>
  )
}

function CircleButton({
  onClick, color, size, children, disabled, ...rest
}: {
  onClick: () => void
  color: string
  size: number
  children: React.ReactNode
  disabled?: boolean
  'aria-label'?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      {...rest}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'transparent',
        border: `2px solid ${color}`,
        color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? 0.4 : 1,
        transition: 'transform 0.1s, opacity 0.2s',
        flexShrink: 0,
      }}
    />
  )
}
