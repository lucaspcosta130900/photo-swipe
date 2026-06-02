import { Trash2, Heart, RotateCcw } from 'lucide-react'
import type { DecisionRecord } from '../types'

interface Props {
  decisions: DecisionRecord[]
  onRestart: () => void
}

export function ResultsScreen({ decisions, onRestart }: Props) {
  const toDelete = decisions.filter(d => d.decision === 'delete')
  const toKeep = decisions.filter(d => d.decision === 'keep')

  const totalSize = toDelete.reduce((acc, d) => acc + d.item.size, 0)
  const totalMB = (totalSize / (1024 * 1024)).toFixed(1)

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '24px 16px',
      overflowY: 'auto',
      gap: 24,
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>Revisão Concluída</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>
          {decisions.length} itens avaliados
        </p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'flex', gap: 12 }}>
        <SummaryCard
          icon={<Trash2 size={22} />}
          color="#f87171"
          label="Para apagar"
          count={toDelete.length}
          subtitle={`${totalMB} MB`}
        />
        <SummaryCard
          icon={<Heart size={22} />}
          color="#4ade80"
          label="Para manter"
          count={toKeep.length}
          subtitle=" "
        />
      </div>

      {toDelete.length > 0 && (
        <section>
          <h2 style={{ fontSize: 16, color: '#f87171', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trash2 size={16} /> Para apagar
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
            {toDelete.map(d => (
              <Thumbnail key={d.item.id} item={d} />
            ))}
          </div>
          <p style={{ marginTop: 12, fontSize: 13, color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
            Abra o app de Fotos e apague manualmente os itens marcados acima.
          </p>
        </section>
      )}

      {toKeep.length > 0 && (
        <section>
          <h2 style={{ fontSize: 16, color: '#4ade80', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Heart size={16} /> Para manter
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
            {toKeep.map(d => (
              <Thumbnail key={d.item.id} item={d} />
            ))}
          </div>
        </section>
      )}

      <button
        onClick={onRestart}
        style={{
          marginTop: 'auto',
          padding: '16px',
          borderRadius: 12,
          background: '#fff',
          color: '#000',
          fontSize: 16,
          fontWeight: 700,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <RotateCcw size={18} /> Nova sessão
      </button>
    </div>
  )
}

function SummaryCard({ icon, color, label, count, subtitle }: {
  icon: React.ReactNode
  color: string
  label: string
  count: number
  subtitle: string
}) {
  return (
    <div style={{
      flex: 1,
      background: '#1a1a1a',
      borderRadius: 12,
      padding: '16px 12px',
      border: `1px solid ${color}33`,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    }}>
      <div style={{ color, display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        {icon} {label}
      </div>
      <div style={{ fontSize: 36, fontWeight: 700 }}>{count}</div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{subtitle}</div>
    </div>
  )
}

function Thumbnail({ item }: { item: DecisionRecord }) {
  return (
    <div style={{ aspectRatio: '1', borderRadius: 8, overflow: 'hidden', background: '#111' }}>
      {item.item.type === 'video' ? (
        <video src={item.item.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted />
      ) : (
        <img src={item.item.url} alt={item.item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      )}
    </div>
  )
}
