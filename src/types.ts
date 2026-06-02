export interface MediaItem {
  id: string
  url: string
  type: 'image' | 'video'
  name: string
  size: number
  lastModified: number
}

export type SwipeDecision = 'keep' | 'delete'

export interface DecisionRecord {
  item: MediaItem
  decision: SwipeDecision
}
