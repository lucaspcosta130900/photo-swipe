import { useRef } from 'react'
import { ImagePlus } from 'lucide-react'

interface Props {
  onFiles: (files: FileList) => void
  loading: boolean
}

export function ImportScreen({ onFiles, loading }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      padding: 32,
      gap: 32,
      textAlign: 'center',
    }}>
      <div>
        <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: -1 }}>Photo Swipe</h1>
        <p style={{ marginTop: 8, color: 'rgba(255,255,255,0.5)', fontSize: 16, lineHeight: 1.5 }}>
          Deslize para a direita para manter,<br />para a esquerda para apagar
        </p>
      </div>

      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          padding: '40px 48px',
          borderRadius: 20,
          border: '2px dashed rgba(255,255,255,0.2)',
          background: 'rgba(255,255,255,0.04)',
          color: '#fff',
          fontSize: 16,
          width: '100%',
          maxWidth: 320,
          transition: 'border-color 0.2s',
        }}
      >
        <ImagePlus size={48} strokeWidth={1.2} />
        <div>
          <div style={{ fontWeight: 600 }}>
            {loading ? 'Carregando...' : 'Selecionar fotos e vídeos'}
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
            Abre a galeria do iPhone — acessa iCloud Fotos
          </div>
        </div>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        style={{ display: 'none' }}
        onChange={e => e.target.files && onFiles(e.target.files)}
      />

      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)', maxWidth: 280, lineHeight: 1.6 }}>
        As fotos ficam apenas no seu dispositivo. Nada é enviado para servidores externos.
      </p>
    </div>
  )
}
