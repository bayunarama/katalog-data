import { create } from 'zustand'
import type { TIncident, TResource, TEmergencyCall, TShelter, TImpactSummary } from '../types/disaster.types'

const MOCK_INCIDENTS: TIncident[] = [
  { id: 'inc-001', type: 'FLOOD', lngLat: [106.82, -6.19], status: 'critical', iconName: 'drop', severity: 'critical', hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { name: 'Banjir Kanal Barat', depth_m: 3.2, affected_pop: 4500 } },
  { id: 'inc-002', type: 'FLOOD', lngLat: [106.84, -6.21], status: 'alert', iconName: 'drop-half', severity: 'alert', hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { name: 'Genangan Kemayoran', depth_m: 1.1, affected_pop: 1200 } },
  { id: 'inc-003', type: 'EARTHQUAKE', lngLat: [106.79, -6.17], status: 'critical', iconName: 'waves', severity: 'critical', hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { name: 'Gempa Grogol', magnitude: 5.8, depth_km: 12 } },
]

const MOCK_RESOURCES: TResource[] = [
  { id: 'res-001', type: 'RESCUE_TEAM', name: 'Tim SAR Alpha', lngLat: [106.825, -6.185], status: 'normal', iconName: 'first-aid-kit', available: true, hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { members: 12, status: 'Aktif' } },
  { id: 'res-002', type: 'AMBULANCE', name: 'Ambulans 01', lngLat: [106.835, -6.195], status: 'critical', iconName: 'ambulance', available: false, hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { driver: 'Budi', status: 'Dalam Perjalanan' } },
  { id: 'res-003', type: 'HELICOPTER', name: 'Heli Evak Bravo', lngLat: [106.815, -6.175], status: 'alert', iconName: 'airplane', available: true, hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { pilot: 'Capt. Sari', status: 'Standby' } },
  { id: 'res-004', type: 'RESCUE_TEAM', name: 'Tim SAR Beta', lngLat: [106.845, -6.205], status: 'normal', iconName: 'first-aid-kit', available: true, hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { members: 8, status: 'Bergerak' } },
  { id: 'res-005', type: 'SUPPLY_TRUCK', name: 'Truk Logistik 03', lngLat: [106.810, -6.200], status: 'info', iconName: 'truck', available: true, hover: { enabled: true }, click: { enabled: true, action: 'modal' }, data: { cargo: 'Makanan & Air', status: 'Menuju Posko' } },
]

const MOCK_EMERGENCY_CALLS: TEmergencyCall[] = [
  { id: 'ec-001', message: 'Warga terjebak di lantai 2, air setinggi 2m', lngLat: [106.823, -6.193], urgency: 'critical', timestamp: '14:32', reporterName: 'Pak Hendra', hasMedia: true },
  { id: 'ec-002', message: 'Jembatan putus, perlu alat berat segera', lngLat: [106.838, -6.188], urgency: 'high', timestamp: '14:28', reporterName: 'Bu Siti' },
  { id: 'ec-003', message: 'Kelompok lansia butuh evakuasi, 15 orang', lngLat: [106.817, -6.210], urgency: 'high', timestamp: '14:25', reporterName: 'Pak RT 03', hasMedia: false },
  { id: 'ec-004', message: 'Genangan di Jl. Kebon Kacang setinggi lutut', lngLat: [106.831, -6.200], urgency: 'medium', timestamp: '14:18', reporterName: 'Warga anonim' },
  { id: 'ec-005', message: 'Stok obat-obatan di Posko 4 menipis', lngLat: [106.843, -6.215], urgency: 'medium', timestamp: '14:10', reporterName: 'Tim Medis' },
  { id: 'ec-006', message: 'Anak kecil terpisah dari keluarga di area evakuasi', lngLat: [106.808, -6.182], urgency: 'high', timestamp: '14:05', hasMedia: true },
]

const MOCK_SHELTERS: TShelter[] = [
  { id: 'sh-001', name: 'Posko Utama GOR Kemayoran', lngLat: [106.845, -6.165], capacity: 2000, occupied: 1847, status: 'open' },
  { id: 'sh-002', name: 'Posko SMAN 7 Jakarta', lngLat: [106.820, -6.182], capacity: 800, occupied: 800, status: 'full' },
  { id: 'sh-003', name: 'Posko Masjid Raya Grogol', lngLat: [106.793, -6.171], capacity: 500, occupied: 312, status: 'open' },
  { id: 'sh-004', name: 'Posko Gedung Serbaguna RW 05', lngLat: [106.832, -6.208], capacity: 300, occupied: 88, status: 'open' },
  { id: 'sh-005', name: 'Posko Lapangan Mandala', lngLat: [106.858, -6.195], capacity: 1200, occupied: 943, status: 'open' },
]

const MOCK_IMPACT: TImpactSummary = {
  estimatedVictims: 28_430,
  evacuated: 14_892,
  buildingsDamaged: 2_847,
  areasAffectedKm2: 38.4,
  activeShelters: 4,
  rescueTeamsDeployed: 23,
}

type TIncidentStore = {
  incidents: TIncident[]
  resources: TResource[]
  emergencyCalls: TEmergencyCall[]
  shelters: TShelter[]
  impact: TImpactSummary
  selectedId: string | null
  select: (id: string | null) => void
  setIncidents: (data: TIncident[]) => void
  setResources: (data: TResource[]) => void
}

export const useIncidentStore = create<TIncidentStore>((set) => ({
  incidents: MOCK_INCIDENTS,
  resources: MOCK_RESOURCES,
  emergencyCalls: MOCK_EMERGENCY_CALLS,
  shelters: MOCK_SHELTERS,
  impact: MOCK_IMPACT,
  selectedId: null,
  select: (id) => set({ selectedId: id }),
  setIncidents: (data) => set({ incidents: data }),
  setResources: (data) => set({ resources: data }),
}))
