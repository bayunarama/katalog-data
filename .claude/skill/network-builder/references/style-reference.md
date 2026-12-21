# Network Style Reference

> A curated guide for matching visual styles to network domains. Use this to fast-track aesthetic decisions when building any cinematic network visualization.

---

## Domain → Style Matrix

| Domain | Keywords | Primary Style | Secondary | Tertiary |
|---|---|---|---|---|
| AI Agent Systems | ai, agent, llm, autonomous, neural, reasoning | Neural Cinematic | Hologram | Quantum Minimal |
| Social Network | social graph, follower, community, creator | Organic Flow | Pastel | Cyberpunk |
| Cybersecurity Network | security, cyber, firewall, SOC, SIEM, defense | Night Ops | Cyberpunk | Military |
| Telecom Infrastructure | BTS, ISP, fiber, 5G, network provider | Blueprint | Dark Grid | Heatmap |
| Cloud Architecture | kubernetes, microservices, cloud, infra | Enterprise Architecture | Blueprint | Minimal |
| Blockchain Network | blockchain, validator, node, crypto, web3 | Quantum Grid | Hologram | Cyberpunk |
| Logistics Network | fleet, delivery, supply chain, logistics | Transit | Traffic | Minimal |
| Financial Transaction Network | fintech, banking, fraud, payment | Corporate | Dark Minimal | Heatmap |
| IoT Ecosystem | IoT, smart device, sensor, edge device | Smart Grid | Blueprint | Neural Cinematic |
| Smart City Network | smart city, urban, public system | Terrain 3D | Blueprint | Hologram |
| Knowledge Graph | semantic, ontology, research, knowledge | Neural Cinematic | Minimal | Monochrome |
| Data Lineage Network | ETL, pipeline, warehouse, lineage | Blueprint | Corporate | Minimal |
| Monitoring / Observability | observability, telemetry, realtime metrics | Heatmap | Data Galaxy | Dark Grid |
| Gaming Ecosystem | gaming, esports, multiplayer, player network | Cyberpunk | Hologram | Neon Arena |
| Healthcare System | hospital, pharma, medical, healthcare | Light Corporate | Minimal | Blueprint |
| Government Infrastructure | government, civic, public services | Corporate | Blueprint | Minimal |
| Energy Grid | utility, PLN, electricity, power grid | Smart Grid | Blueprint | Night Ops |
| Transportation System | mobility, transport, transit, railway | Transit | Traffic | Terrain 3D |
| Research Network | science, research, academic, lab | Topographic | Monochrome | Minimal |
| Military Operations | military, tactical, defense, battlefield | Military | Night Ops | Satellite |
| Satellite / Space Network | satellite, orbital, aerospace, space | Orbital | Hologram | Deep Space |
| Ecommerce Ecosystem | ecommerce, marketplace, customer graph | Pastel | Corporate | Minimal |
| Enterprise Workflow | workflow, organization, business flow | Corporate | Enterprise Architecture | Minimal |

---

## Style Palettes

### 1. Neural Cinematic
> For AI agent systems, knowledge graphs, and intelligent networks

**Mood:** Living intelligence, neural pulses, organic complexity
**Palette:**
```
--node-core:      #00d4ff   (cyan glow)
--node-active:    #7b2fff   (neural purple)
--node-sleeping:  #1a3a4a   (dim cyan)
--edge-flow:      #00d4ff40 (transparent cyan)
--bg:             #030810   (near-black deep space)
--accent:         #ff2d7b   (neural pink)
--particle:       #00d4ff   (cyan particles)
```
**Node shapes:** Sphere (core) + Icosahedron (agents) + Torus (loops)
**Edge style:** Animated gradient lines with particle flow
**Bloom:** strength 1.8, cyan-heavy
**Motion:** Pulsing expansion, orbit drift, pulse on data transfer
**Fonts:** Space Grotesk / JetBrains Mono

---

### 2. Hologram
> Universal secondary style, adds sci-fi ethereal layer

**Mood:** Ghostly, translucent, futuristic glass
**Palette:**
```
--node-core:      #00ffff   (pure cyan hologram)
--node-inner:     #0a2a3a   (dark glass core)
--node-glow:      #00ffff50 (outer glow)
--edge-flow:      #00ffff30 (faint hologram line)
--bg:             #050a12   (deep space)
--accent:         #ff7700   (hologram amber)
```
**Node textures:** MeshPhysicalMaterial with transmission + opacity
**Effect:** `THREE.MeshPhysicalMaterial` transmission ~0.6, roughness ~0.1
**Bloom:** strength 2.0 (strongest), warm white core
**Motion:** Floating wobble, shimmer on hover

---

### 3. Cyberpunk
> For gaming, cybersecurity, blockchain, and edgy tech networks

**Mood:** Neon-soaked urban nightscape, electric tension
**Palette:**
```
--node-core:      #ff00ff   (hot magenta)
--node-core-2:    #00ff88   (electric green)
--node-dark:      #1a0033  (dark purple base)
--edge-low:       #ff00ff40 (faint magenta)
--edge-high:      #00ff88  (bright green for active links)
--bg:             #0a0015   (near-black purple)
--accent:         #ffff00   (neon yellow)
--neon-pulse:     #ff00ff   (pulsing neon)
```
**Node shapes:** Octahedron (aggressive) + Diamond cuts
**Edge style:** Neon tube with inner glow
**Bloom:** strength 2.2, magenta bias
**Effects:** Scan lines, chromatic aberration on hover
**Motion:** Flicker, glitch on interaction, fast particle flow

---

### 4. Organic Flow
> For social networks, communities, and biological-like structures

**Mood:** Soft, warm, living topology — nodes breathe and flow
**Palette:**
```
--node-primary:   #ff6b9d   (warm coral pink)
--node-secondary:#c084fc   (soft lavender)
--node-tertiary: #fb923c   (warm amber)
--edge-flow:      #ff6b9d40 (pink transparent)
--edge-dim:       #ffffff20 (near-white faint lines)
--bg:             #0f0a1a   (dark grape)
--accent:         #facc15   (warm gold)
--particle:       #ff6b9d   (pink ambient particles)
```
**Node shapes:** Sphere (organic, vary by size) + Droplet for new nodes
**Edge style:** Bezier curves, soft opacity, breathing animation
**Bloom:** strength 1.4 (softer), warm pink bias
**Motion:** Swaying, pulsing like a heartbeat, organic clustering
**Typography:** Nunito / Quicksand (rounded, friendly)

---

### 5. Night Ops
> For military, security, and dark surveillance networks

**Mood:** Tactical, secretive, high-stakes monitoring
**Palette:**
```
--node-core:      #00ff41   (night vision green)
--node-alert:     #ff3333   (alert red)
--node-pending:   #1a472a   (dim green)
--edge-flow:      #00ff4130 (faint green lines)
--bg:             #000a05   (near-black green-tinted)
--accent:         #ff6600   (tactical orange)
--grid:           #00ff4115 (green grid overlay)
--radar:          #00ff4120 (radar sweep effect)
```
**Node shapes:** Diamond (detection) + Hexagon (units)
**Edge style:** Dashed tactical lines, radar sweep particles
**Bloom:** strength 1.0 (subtle), green heavy
**Effects:** Grid overlay, radar sweep animation, scanline HUD
**Motion:** Slow zoom sweeps, ping expansion on detection

---

### 6. Blueprint
> For telecom, infrastructure, cloud architecture, and enterprise networks

**Mood:** Technical precision, architectural clarity, engineering aesthetic
**Palette:**
```
--node-core:      #3b82f6   (blueprint blue)
--node-active:    #60a5fa   (light blueprint blue)
--node-dim:       #1e3a5f   (dark blueprint)
--edge-primary:   #3b82f6   (solid blue lines)
--edge-fiber:     #22d3ee   (cyan for fiber/higher bandwidth)
--bg:             #020c1b   (deep blueprint dark)
--grid:           #1e3a5f30 (blueprint grid lines)
--accent:         #f59e0b   (amber for active/highlight)
--text:           #93c5fd   (blueprint label text)
```
**Node shapes:** Rectangle (data centers) + Circle (endpoints) + Pentagon (gateways)
**Edge style:** Solid lines for copper, cyan dashed for fiber optic
**Bloom:** strength 1.2, cool blue
**Effects:** Blueprint grid background, schematic lines, measurement annotations
**Motion:** Straight trajectories, precise movements, tick animations

---

### 7. Quantum Grid
> For blockchain, validator networks, crypto systems

**Mood:** Cryptographic precision, distributed trust, decentralized energy
**Palette:**
```
--node-validator: #00ff88   (proof green)
--node-node:      #00d4ff   (node cyan)
--node-pending:   #ffd700   (mining/staking gold)
--node-malicious: #ff3333   (red flag)
--edge-flow:      #00ff8840 (green flow)
--bg:             #050510   (quantum dark)
--accent:         #a855f7   (quantum purple)
--pulse:          #00ff88   (validator pulse)
--grid:           #a855f720 (quantum grid)
```
**Node shapes:** Cube (validator) + Octahedron (full node) + Tetrahedron (light node)
**Edge style:** Pulsing transactions with directional flow
**Bloom:** strength 1.6, green-cyan dual
**Effects:** Quantum entanglement lines, block visualizer, hash ripple
**Motion:** Block propagation animation, stake pulse, transaction flow

---

### 8. Heatmap
> For observability, monitoring, and data intensity networks

**Mood:** Data intensity, temperature gradients, thermal awareness
**Palette:**
```
--node-cold:      #3b82f6   (cold blue)
--node-warm:      #fbbf24   (warm yellow)
--node-hot:       #ef4444   (hot red)
--edge-high:      #ef4444
--edge-mid:        #fbbf24
--edge-low:        #3b82f6
--bg:             #0a0505   (dark warm tint)
--accent:         #22d3ee   (cool contrast)
--heatmap-gradient: linear-gradient(#3b82f6, #22d3ee, #f59e0b, #ef4444)
```
**Node shapes:** Sphere (size = intensity value)
**Edge style:** Color-coded by latency/load — blue (low) → red (high)
**Bloom:** strength 1.4, warm bias
**Effects:** Thermal glow around hot nodes, heat distortion
**Motion:** Pulse rate = intensity, expand on spike
**Use with:** Actual metric values (CPU, latency, error rate)

---

### 9. Transit
> For logistics, fleet management, and transportation networks

**Mood:** Moving, dynamic, route-aware — nodes are vehicles and hubs
**Palette:**
```
--node-hub:       #fbbf24   (warehouse gold)
--node-depot:     #f59e0b   (depot amber)
--node-vehicle:   #ffffff   (white vehicle)
--edge-route:      #fbbf2480 (planned route)
--edge-active:     #22d3ee  (active delivery)
--bg:             #0a0f1a   (night logistics)
--accent:         #3b82f6   (route planning blue)
--movement:       #22d3ee   (movement trail)
```
**Node shapes:** Octagon (distribution center) + Circle (depot) + Triangle (vehicle)
**Edge style:** Route lines with animated dashes, trail after glow
**Bloom:** strength 1.2, route color
**Effects:** GPS trail, route corridor, ETD countdown, route deviation
**Motion:** Node movement along edges, smooth follow, route replan animation

---

### 10. Smart Grid
> For IoT ecosystems, energy grids, and utility networks

**Mood:** Controlled power flow, sensor networks, real-time telemetry
**Palette:**
```
--node-source:    #fbbf24   (power source gold)
--node-sensor:    #60a5fa   (sensor blue)
--node-consumer:  #a3e635   (consumer green)
--node-battery:   #4ade80   (battery levels)
--edge-power:     #fbbf2440 (power lines)
--bg:             #0a100a   (dark grid)
--accent:         #22d3ee   (sensor network)
--grid:           #1a4a1a20 (grid overlay)
--alert:          #ef4444   (overload alert)
```
**Node shapes:** Hexagon (grid nodes) + Circle (sensors) + Rectangle (generators)
**Edge style:** Thick power lines with flow animation, dashed for wireless
**Bloom:** strength 1.3, golden for power, cyan for data links
**Effects:** Power flow animation, sensor ping, load balancing pulse
**Motion:** Constant energy flow, flicker on power surge

---

### 11. Corporate
> For financial, enterprise, government, and healthcare networks

**Mood:** Professional, trustworthy, data-driven authority
**Palette:**
```
--node-primary:   #3b82f6   (corporate blue)
--node-secondary: #64748b   (slate gray)
--node-highlight: #0ea5e9   (bright blue)
--edge-primary:   #3b82f680 (solid corporate lines)
--edge-dim:        #33415560 (faint lines)
--bg:             #0c1117   (dark corporate)
--accent:         #22d3ee   (alert/interaction)
--card:           #1e293b   (panel background)
```
**Node shapes:** Circle (balanced) + Rounded rectangle (entities)
**Edge style:** Clean solid lines, minimal animation
**Bloom:** strength 1.0 (subtle), professional
**Motion:** Smooth, steady transitions — no flashy effects
**Typography:** Inter / IBM Plex Sans (clean, authoritative)

---

### 12. Orbital
> For satellite, space, and aerospace networks

**Mood:** Cosmic scale, orbital mechanics, deep space awareness
**Palette:**
```
--node-satellite: #ffffff   (white satellite)
--node-station:  #c4b528   (gold station)
--node-ground:  海岸 #38bdf8   (ground station sky blue)
--node-debris:    #6b7280   (debris gray)
--edge-orbit:     #ffffff30 (orbital trace)
--bg:             #000005   (deepest space black)
--starfield:      #ffffff10 (star particles)
--accent:         #f59e0b   (solar event amber)
```
**Node shapes:** Custom satellite shapes + Ring (orbital paths)
**Edge style:** Dotted orbital traces, geostationary ring
**Bloom:** strength 1.8, subtle white glow
**Effects:** Star field particles, orbital path traces, Lagrange points
**Motion:** Orbital rotation, eclipse shadow, ground track

---

### 13. Pastel
> For ecommerce, social (friendly), and light-hearted networks

**Mood:** Approachable, soft, modern and clean
**Palette:**
```
--node-primary:   #f472b6   (pink)
--node-secondary: #a78bfa   (lavender)
--node-tertiary:  #6ee7b7   (mint green)
--edge-flow:      #f472b640 (soft pink lines)
--bg:             #0f0d15   (soft dark)
--accent:         #fbbf24   (golden coral)
--card:           #1a1625   (soft card bg)
```
**Node shapes:** Rounded spheres, bubbly feel
**Edge style:** Soft gradient lines, low opacity
**Bloom:** strength 1.2, warm bias
**Motion:** Gentle floating, bouncy hover
**Typography:** Quicksand / Poppins (rounded, modern)
**Note:** Works best in dark mode — pastel on light feels washed out

---

### 14. Deep Space
> For astronomical, research, and exploratory networks

**Mood:** Vast, sparse, discovering the unknown
**Palette:**
```
--node-star:      #ffffff   (white star)
--node-planet:    #3b82f6   (blue planet)
--node-nebula:    #a855f7   (purple nebula)
--edge-dim:       #ffffff15 (faint connection)
--bg:             #00000000 (transparent cosmic void)
--starfield:      #ffffff   (star particles)
--accent:         #ff6b35   (orange nova)
```
**Node shapes:** Point (distant star) + Sphere (planet) + Irregular (nebula)
**Edge style:** Almost invisible — just enough to show connection
**Bloom:** strength 0.8 (subtle), deep amber
**Effects:** Star field, nebula cloud shader, gravitational lens effect
**Motion:** Slow cosmic drift, parallax on zoom

---

## Quick Decision Flow

```
User describes network domain
         │
         ▼
Match against Keywords column in matrix (fuzzy match)
         │
         ▼
Pick Primary Style as base
         │
         ├─ If >500 nodes → check Performance tier
         ├─ If complex hierarchy → consider ELK layout + Secondary style blend
         └─ If mixed domains → layer Tertiary on per-node-type basis
```

### Blending Rules
- **Base = primary** — drives overall mood, background, bloom, dominant node color
- **Layer = secondary** — used for node subtypes or edge categories
- **Accent = tertiary** — highlights, alerts, interaction feedback

**Example:** Blockchain network with proof-of-stake validators
- Base: `Quantum Grid` (primary)
- Validator nodes: brighter `--node-validator` (green glow)
- Light nodes: dimmer `--node-node` (cyan)
- Transaction edges: directional flow particles
- Alert: switch to `Night Ops` red for malicious node

---

## Node Type Color Buckets

Use these semantic buckets when building multi-type networks. Assign each node type a bucket, then map to the active style's palette.

| Bucket | Purpose | Common types |
|---|---|---|
| `CORE` | Primary hub, central authority, main controller | Primary entity, headquarters, root |
| `HUB` | Secondary aggregation point | Cluster head, gateway, broker |
| `LEAF` | End device, leaf node, terminal | Sensor, worker, client, wallet |
| `BRIDGE` | Cross-domain connector | API gateway, bridge node, relay |
| `FLAG` | Alert, suspicious, attention-needed | Malicious, failover, error, expired |
| `NEW` | Recently added, joining | Pending, onboarding, bootstrap |
| `INACTIVE` | Dormant, disconnected | Offline, sleeping, archived |

---

## Implementation Checklist Per Style

Every style implementation must include:

- [ ] Background: deep dark with optional grid/field
- [ ] Node mesh: correct geometry per style
- [ ] Node material: emissive glow + outer glow sphere
- [ ] Edge material: animated directional particles (except Minimal/Monochrome)
- [ ] Bloom pass: strength tuned to style recommendation
- [ ] Fog: subtle depth fog for 3D space
- [ ] HUD overlay: semi-transparent panels using `var(--card)` and `var(--border)`
- [ ] Loading screen: stylized to match the active style

---

## CDN Palette Pre-sets (drop-in CSS variables)

Paste this block into your HTML `<style>` to quickly adopt a style without designing from scratch:

```css
/* ════ NEURAL CINEMATIC ════ */
.nn { --bg:#030810; --primary:#00d4ff; --accent:#ff2d7b; --secondary:#7b2fff; --node-core:#00d4ff; --glow:#00d4ff; --edge:#00d4ff40; --particle:#00d4ff; --text:#e0f7ff; }

/* ════ CYBERPUNK ════ */
.cp { --bg:#0a0015; --primary:#ff00ff; --accent:#ffff00; --secondary:#00ff88; --node-core:#ff00ff; --glow:#ff00ff; --edge:#ff00ff40; --particle:#ff00ff; --text:#ff00ff; }

/* ════ ORGANIC FLOW ════ */
.of { --bg:#0f0a1a; --primary:#ff6b9d; --accent:#facc15; --secondary:#c084fc; --node-core:#ff6b9d; --glow:#ff6b9d; --edge:#ff6b9d40; --particle:#ff6b9d; --text:#ffe4f3; }

/* ════ NIGHT OPS ════ */
.no { --bg:#000a05; --primary:#00ff41; --accent:#ff6600; --secondary:#ff3333; --node-core:#00ff41; --glow:#00ff41; --edge:#00ff4140; --particle:#00ff41; --text:#00ff41; }

/* ════ BLUEPRINT ════ */
.bp { --bg:#020c1b; --primary:#3b82f6; --accent:#f59e0b; --secondary:#22d3ee; --node-core:#3b82f6; --glow:#3b82f6; --edge:#3b82f680; --particle:#22d3ee; --text:#93c5fd; }

/* ════ QUANTUM GRID ════ */
.qg { --bg:#050510; --primary:#00ff88; --accent:#a855f7; --secondary:#00d4ff; --node-core:#00ff88; --glow:#00ff88; --edge:#00ff8840; --particle:#00ff88; --text:#b9f5d0; }

/* ════ HEATMAP ════ */
.hm { --bg:#0a0505; --primary:#ef4444; --accent:#22d3ee; --secondary:#fbbf24; --node-core:#ef4444; --glow:#ef4444; --edge:#ef4444; --particle:#fbbf24; --text:#fef2f2; }

/* ════ TRANSIT ════ */
.tr { --bg:#0a0f1a; --primary:#fbbf24; --accent:#3b82f6; --secondary:#22d3ee; --node-core:#fbbf24; --glow:#fbbf24; --edge:#fbbf2480; --particle:#22d3ee; --text:#fef9c3; }

/* ════ SMART GRID ════ */
.sg { --bg:#0a100a; --primary:#fbbf24; --accent:#22d3ee; --secondary:#a3e635; --node-core:#fbbf24; --glow:#fbbf24; --edge:#fbbf2440; --particle:#4ade80; --text:#fef08a; }

/* ════ CORPORATE ════ */
.co { --bg:#0c1117; --primary:#3b82f6; --accent:#22d3ee; --secondary:#64748b; --node-core:#3b82f6; --glow:#3b82f6; --edge:#3b82f680; --particle:#22d3ee; --text:#e2e8f0; }

/* ════ ORBITAL ════ */
.or { --bg:#000005; --primary:#ffffff; --accent:#f59e0b; --secondary:#38bdf8; --node-core:#ffffff; --glow:#ffffff; --edge:#ffffff30; --particle:#ffffff; --text:#f0f9ff; }

/* ════ PASTEL ════ */
.ps { --bg:#0f0d15; --primary:#f472b6; --accent:#fbbf24; --secondary:#a78bfa; --node-core:#f472b6; --glow:#f472b6; --edge:#f472b640; --particle:#6ee7b7; --text:#fdf4ff; }

/* ════ DEEP SPACE ════ */
.ds { --bg:#00000000; --primary:#ffffff; --accent:#f59e0b; --secondary:#a855f7; --node-core:#ffffff; --glow:#ffffff; --edge:#ffffff15; --particle:#ffffff; --text:#f0f9ff; }
```

**Usage:** Add the class to `<body>` (e.g. `<body class="nn">`) or use only the variables you need alongside your design system tokens. These are one-line overrides for the style system — always layer on top of the canonical design system.

---

## Further Reading

- ForceGraph3D API → `forcegraph3d.md`
- GSAP camera + Framer Motion HUD → `animations.md`
- Performance scaling (>500 nodes) → `performance.md`
