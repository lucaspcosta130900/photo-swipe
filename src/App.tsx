import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useMediaLoader } from './hooks/useMediaLoader'
import { SwipeCard } from './components/SwipeCard'
import { ActionButtons } from './components/ActionButtons'
import { ImportScreen } from './components/ImportScreen'
import { ResultsScreen } from './components/ResultsScreen'
import type { DecisionRecord, SwipeDecision } from './types'

type Screen = 'import' | 'swipe' | 'results'

export default function App() {
  const { items, loading, loadFromFiles, removeFirst } = useMediaLoader()
  const [screen, setScreen] = useState<Screen>('import')
  const [decisions, setDecisions] = useState<DecisionRecord[]>([])
  const [history, setHistory] = useState<DecisionRecord[]>([])

  const handleFiles = (files: FileList) => {
    loadFromFiles(files)
    setDecisions([])
    setHistory([])
    setScreen('swipe')
  }

  const handleDecision = useCallback((decision: SwipeDecision) => {
    if (items.length === 0) return
    const record: DecisionRecord = { item: items[0], decision }
    setDecisions(prev => [...prev, record])
    setHistory(prev => [...prev, record])
    removeFirst()

    if (items.length === 1) {
      setTimeout(() => setScreen('results'), 400)
    }
  }, [items, removeFirst])

  const handleUndo = useCallback(() => {
    // TODO: implement undo — requires restoring items stack
  }, [])

  const handleRestart = () => {
    setScreen('import')
    setDecisions([])
    setHistory([])
  }

  if (screen === 'import') {
    return <ImportScreen onFiles={handleFiles} loading={loading} />
  }

  if (screen === 'results') {
    return <ResultsScreen decisions={decisions} onRestart={handleRestart} />
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '16px 16px 8px',
      gap: 12,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
          {items.length} restantes
        </span>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
          {decisions.length} avaliados
        </span>
      </div>

      {/* Card stack */}
      <div style={{ position: 'relative', flex: 1 }}>
        <AnimatePresence>
          {items.slice(0, 2).reverse().map((item, idx, arr) => (
            <SwipeCard
              key={item.id}
              item={item}
              isTop={idx === arr.length - 1}
              onDecision={handleDecision}
            />
          ))}
        </AnimatePresence>

        {items.length === 0 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: 'rgba(255,255,255,0.3)',
            fontSize: 18,
          }}>
            Carregando resultados...
          </div>
        )}
      </div>

      {/* Hint labels */}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 8px', flexShrink: 0 }}>
        <span style={{ fontSize: 13, color: '#f87171', opacity: 0.7 }}>← Apagar</span>
        <span style={{ fontSize: 13, color: '#4ade80', opacity: 0.7 }}>Manter →</span>
      </div>

      {/* Action buttons */}
      <ActionButtons
        onDecision={handleDecision}
        onUndo={handleUndo}
        canUndo={history.length > 0}
      />
    </div>
  )
}
