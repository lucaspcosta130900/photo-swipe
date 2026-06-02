import { useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import type { MediaItem, SwipeDecision } from '../types'

interface Props {
  item: MediaItem
  onDecision: (decision: SwipeDecision) => void
  isTop: boolean
}

const SWIPE_THRESHOLD = 100

export function SwipeCard({ item, onDecision, isTop }: Props) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-300, 0, 300], [-25, 0, 25])
  const keepOpacity = useTransform(x, [0, SWIPE_THRESHOLD], [0, 1])
  const deleteOpacity = useTransform(x, [-SWIPE_THRESHOLD, 0], [1, 0])
  const videoRef = useRef<HTMLVideoElement>(null)
  const [dragging, setDragging] = useState(false)

  const flyOut = (direction: SwipeDecision) => {
    const targetX = direction === 'keep' ? 600 : -600
    animate(x, targetX, {
      duration: 0.35,
      ease: 'easeOut',
      onComplete: () => onDecision(direction),
    })
  }

  const handleDragEnd = () => {
    setDragging(false)
    const current = x.get()
    if (current > SWIPE_THRESHOLD) {
      flyOut('keep')
    } else if (current < -SWIPE_THRESHOLD) {
      flyOut('delete')
    } else {
      animate(x, 0, { duration: 0.3, type: 'spring' })
    }
  }

  if (!isTop) {
    return (
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          scale: 0.95,
          borderRadius: 16,
          overflow: 'hidden',
          background: '#1a1a1a',
        }}
      >
        <MediaContent item={item} videoRef={null} />
      </motion.div>
    )
  }

  return (
    <motion.div
      style={{
        position: 'absolute',
        inset: 0,
        x,
        rotate,
        borderRadius: 16,
        overflow: 'hidden',
        background: '#1a1a1a',
        cursor: dragging ? 'grabbing' : 'grab',
        touchAction: 'none',
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragStart={() => setDragging(true)}
      onDragEnd={handleDragEnd}
    >
      <MediaContent item={item} videoRef={videoRef} />

      {/* Keep label */}
      <motion.div
        style={{
          position: 'absolute',
          top: 40,
          left: 24,
          opacity: keepOpacity,
          border: '4px solid #4ade80',
          color: '#4ade80',
          borderRadius: 8,
          padding: '6px 16px',
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 2,
          transform: 'rotate(-15deg)',
          pointerEvents: 'none',
        }}
      >
        MANTER
      </motion.div>

      {/* Delete label */}
      <motion.div
        style={{
          position: 'absolute',
          top: 40,
          right: 24,
          opacity: deleteOpacity,
          border: '4px solid #f87171',
          color: '#f87171',
          borderRadius: 8,
          padding: '6px 16px',
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 2,
          transform: 'rotate(15deg)',
          pointerEvents: 'none',
        }}
      >
        APAGAR
      </motion.div>

      {/* Bottom gradient with filename */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '40px 16px 16px',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
        pointerEvents: 'none',
      }}>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.name}
        </p>
      </div>

      {/* Tap zones for desktop/accessibility */}
      {isTop && (
        <>
          <button
            onClick={() => flyOut('keep')}
            style={{ position: 'absolute', top: 0, right: 0, width: '30%', height: '100%', opacity: 0 }}
            aria-label="Manter"
          />
          <button
            onClick={() => flyOut('delete')}
            style={{ position: 'absolute', top: 0, left: 0, width: '30%', height: '100%', opacity: 0 }}
            aria-label="Apagar"
          />
        </>
      )}
    </motion.div>
  )
}

function MediaContent({ item, videoRef }: { item: MediaItem; videoRef: React.RefObject<HTMLVideoElement> | null }) {
  if (item.type === 'video') {
    return (
      <video
        ref={videoRef ?? undefined}
        src={item.url}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        autoPlay
        loop
        muted
        playsInline
      />
    )
  }
  return (
    <img
      src={item.url}
      alt={item.name}
      style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
      draggable={false}
    />
  )
}
