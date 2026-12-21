export interface AgentMenuItem {
  label: string
  icon: string
  path?: string
  badge?: string
}

export interface AgentMenuGroup {
  label: string
  items: AgentMenuItem[]
}

export const AGENT_MENU_GROUPS: AgentMenuGroup[] = [
  {
    label: 'PANTAU',
    items: [
      { label: 'Ringkasan', icon: 'gauge' },
      { label: 'Event', icon: 'radar' },
      { label: 'Post', icon: 'note' },
      { label: 'Run analisis', icon: 'pulse' },
    ],
  },
  {
    label: 'KONFIGURASI',
    items: [
      { label: 'POV & agent', icon: 'circles-three-plus', path: '/agent' },
      { label: 'Engine', icon: 'cpu' },
    ],
  },
  {
    label: 'WORKSPACE',
    items: [
      { label: 'Framework', icon: 'tree-structure' },
      { label: 'Taksonomi', icon: 'stack' },
      { label: 'Topik ACIS', icon: 'tag' },
    ],
  },
  {
    label: 'ADMIN',
    items: [
      { label: 'Pengguna', icon: 'users' },
      { label: 'Workspace', icon: 'buildings' },
      { label: 'Persetujuan', icon: 'tray', badge: '4' },
    ],
  },
]
