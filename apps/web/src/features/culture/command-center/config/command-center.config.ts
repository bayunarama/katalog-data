import type { TCulturalEvent, TLayer, TMapMarker, TNewsItem } from '../types/command-center.types'

export const COMMAND_NAVIGATION = [
  { id: 'home', label: 'Home Page', icon: 'house-line' },
  { id: 'heritage', label: 'Relief Candi Prambanan', icon: 'bank' },
  { id: 'cctv', label: 'CCTV Watch', icon: 'video-camera' },
  { id: 'media', label: 'Media Monitoring', icon: 'broadcast' },
  { id: 'event', label: 'Cultural Event', icon: 'calendar-dots' },
]

export const CULTURAL_LAYERS: TLayer[] = [
  { id: 'heritage', label: 'Cagar Budaya', icon: 'bank', count: 1_284, tone: 'tertiary' },
  { id: 'issues', label: 'Isu Kebudayaan', icon: 'warning', count: 37, tone: 'error' },
  { id: 'people', label: 'SDM Kebudayaan', icon: 'users-three', count: 942, tone: 'primary' },
  { id: 'institutions', label: 'Lembaga Kebudayaan', icon: 'buildings', count: 316, tone: 'secondary' },
  { id: 'facilities', label: 'Sarana & Prasarana', icon: 'briefcase', count: 475, tone: 'quaternary' },
  { id: 'advancement', label: 'Objek Pemajuan Budaya', icon: 'scroll', count: 628, tone: 'quinary' },
  { id: 'suspected', label: 'Objek Diduga Cagar Budaya', icon: 'magnifying-glass', count: 189, tone: 'success' },
  { id: 'intangible', label: 'Warisan Budaya Tak Benda', icon: 'mask-happy', count: 751, tone: 'primary' },
]

export const CULTURAL_MARKERS: TMapMarker[] = [
  { id: 'm1', layerId: 'heritage', label: 'Candi Prambanan', location: 'Sleman, DI Yogyakarta', icon: 'bank', tone: 'tertiary', value: 48, longitude: 110.4915, latitude: -7.752, left: 43, top: 56 },
  { id: 'm2', layerId: 'issues', label: 'Pemantauan Isu Budaya', location: 'Jakarta Pusat', icon: 'warning', tone: 'error', value: 12, longitude: 106.8272, latitude: -6.1754, left: 35, top: 49 },
  { id: 'm3', layerId: 'people', label: 'Jaringan SDM Budaya', location: 'Bandung, Jawa Barat', icon: 'users-three', tone: 'primary', value: 91, longitude: 107.6191, latitude: -6.9175, left: 38, top: 52 },
  { id: 'm4', layerId: 'institutions', label: 'Lembaga Budaya Surabaya', location: 'Surabaya, Jawa Timur', icon: 'buildings', tone: 'secondary', value: 46, longitude: 112.7521, latitude: -7.2575, left: 50, top: 55 },
  { id: 'm5', layerId: 'facilities', label: 'Pusat Budaya Makassar', location: 'Makassar, Sulawesi Selatan', icon: 'briefcase', tone: 'quaternary', value: 23, longitude: 119.4327, latitude: -5.1477, left: 62, top: 48 },
  { id: 'm6', layerId: 'advancement', label: 'Objek Pemajuan Bali', location: 'Denpasar, Bali', icon: 'scroll', tone: 'quinary', value: 57, longitude: 115.2126, latitude: -8.65, left: 55, top: 59 },
  { id: 'm7', layerId: 'suspected', label: 'Temuan Arkeologi', location: 'Banjarmasin, Kalimantan Selatan', icon: 'magnifying-glass', tone: 'success', value: 22, longitude: 114.5944, latitude: -3.3186, left: 54, top: 42 },
  { id: 'm8', layerId: 'intangible', label: 'Warisan Tak Benda', location: 'Padang, Sumatera Barat', icon: 'mask-happy', tone: 'primary', value: 70, longitude: 100.3543, latitude: -0.9471, left: 20, top: 42 },
  { id: 'm9', layerId: 'issues', label: 'Isu Pelestarian Situs', location: 'Palembang, Sumatera Selatan', icon: 'warning', tone: 'error', value: 7, longitude: 104.7754, latitude: -2.9761, left: 29, top: 45 },
  { id: 'm10', layerId: 'heritage', label: 'Kompleks Percandian Muaro Jambi', location: 'Muaro Jambi, Jambi', icon: 'bank', tone: 'tertiary', value: 50, longitude: 103.6682, latitude: -1.4719, left: 27, top: 40 },
  { id: 'm11', layerId: 'people', label: 'Jejaring Budaya Papua', location: 'Jayapura, Papua', icon: 'users-three', tone: 'primary', value: 40, longitude: 140.7181, latitude: -2.5337, left: 87, top: 42 },
  { id: 'm12', layerId: 'institutions', label: 'Lembaga Budaya Ambon', location: 'Ambon, Maluku', icon: 'buildings', tone: 'secondary', value: 29, longitude: 128.1814, latitude: -3.6954, left: 73, top: 45 },
  { id: 'm13', layerId: 'advancement', label: 'Pemajuan Budaya Kupang', location: 'Kupang, NTT', icon: 'scroll', tone: 'quinary', value: 19, longitude: 123.607, latitude: -10.1772, left: 68, top: 62 },
  { id: 'm14', layerId: 'intangible', label: 'Tradisi Aceh', location: 'Banda Aceh, Aceh', icon: 'mask-happy', tone: 'primary', value: 31, longitude: 95.3238, latitude: 5.5483, left: 12, top: 31 },
]

export const CULTURAL_EVENTS: TCulturalEvent[] = [
  { id: 'e1', rank: 1, score: 53, title: 'Festival Kota Lama 2026', category: 'Festival Budaya', source: 'Visit Jawa Tengah', location: 'Kota Lama Semarang, Jawa Tengah', date: '1 Okt 2026 — 4 Okt 2026', urgency: 'critical' },
  { id: 'e2', rank: 2, score: 52, title: 'Gelar Budaya Nusantara', category: 'Sosial Budaya', source: 'indonesia.travel', location: 'Pemalang, Jawa Tengah', date: '1 Okt 2026 — 1 Okt 2026' },
  { id: 'e3', rank: 3, score: 51, title: 'Peringatan Pertempuran Lima Hari di Semarang', category: 'Festival Budaya', source: 'Visit Jawa Tengah', location: 'Tugu Muda, Kota Semarang', date: '12 Okt 2026 — 12 Okt 2026', urgency: 'watch' },
  { id: 'e4', rank: 4, score: 50, title: 'Pemuteran Bay Festival', category: 'Sosial Budaya', source: 'indonesia.travel', location: 'Desa Pemuteran, Buleleng, Bali', date: '6 Nov 2026 — 8 Nov 2026' },
  { id: 'e5', rank: 5, score: 49, title: 'Seminar Museum R.A. Kartini', category: 'Festival Budaya', source: 'Visit Jawa Tengah', location: 'Museum R.A. Kartini, Jepara', date: '12 Okt 2026 — 12 Okt 2026' },
  { id: 'e6', rank: 6, score: 48, title: 'Tenganan Pegringsingan Culture Festival', category: 'Sosial Budaya', source: 'indonesia.travel', location: 'Tenganan, Karangasem, Bali', date: '6 Sep 2026 — 6 Nov 2026' },
]

export const NEWS_ITEMS: TNewsItem[] = [
  { id: 'n1', severity: 'critical', title: 'Kodim 0709/Kebumen Tanam Mangrove di Lembupurwo, Jaga Pesisir dari Ancaman Abrasi', source: 'tempo.co' },
  { id: 'n2', severity: 'critical', title: 'SISSCA 2026, Ketika Songket Silungkang Menjadi Panggung Fashion Masa Kini', source: 'berita sumbar' },
  { id: 'n3', severity: 'watch', title: 'Inventarisasi objek budaya diperluas ke 18 kabupaten prioritas', source: 'internal brief' },
]
