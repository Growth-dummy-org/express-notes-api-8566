// Node/Express + TypeScript notes API (build variant 2)

export interface Notes {
  id: number
  name: string
  priority?: string
}

const items: Notes[] = []
let seq = 0

export function all(): Notes[] {
  return items
}

export function add(name: string): Notes {
  const item: Notes = { id: ++seq, name }
  items.push(item)
  return item
}
