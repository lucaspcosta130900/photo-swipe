import { useState, useCallback } from 'react'
import type { MediaItem } from '../types'

export function useMediaLoader() {
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(false)

  const loadFromFiles = useCallback((files: FileList) => {
    setLoading(true)
    const mediaFiles: MediaItem[] = []

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) continue

      mediaFiles.push({
        id: `${file.name}-${file.lastModified}-${file.size}`,
        url: URL.createObjectURL(file),
        type: file.type.startsWith('video/') ? 'video' : 'image',
        name: file.name,
        size: file.size,
        lastModified: file.lastModified,
      })
    }

    // Sort by date (newest first)
    mediaFiles.sort((a, b) => b.lastModified - a.lastModified)
    setItems(mediaFiles)
    setLoading(false)
  }, [])

  const removeFirst = useCallback(() => {
    setItems(prev => {
      if (prev[0]) URL.revokeObjectURL(prev[0].url)
      return prev.slice(1)
    })
  }, [])

  return { items, loading, loadFromFiles, removeFirst }
}
