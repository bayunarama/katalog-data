/* ═══════════════════════════════════════════════════════════════
   TEST-NETWORK-2 — CYBERPUNK NETWORK VISUALIZATION
   ForceGraph3D + Three.js bloom + GSAP + Framer Motion
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ── Library Guards ──────────────────────────────────────────────
if (typeof ForceGraph3D === 'undefined') {
  throw new Error('ForceGraph3D missing — load 3d-force-graph (not force-graph)');
}
if (typeof THREE === 'undefined') {
  throw new Error('THREE missing — load three.min.js BEFORE 3d-force-graph.min.js');
}

// ── Canonical Network Object ────────────────────────────────────
const network = {
  renderer:    { bloom: true, fog: true, antialias: true },
  camera:      { position: { x: 0, y: 50, z: 200 }, fov: 60 },
  layout:      { engine: 'force', spacing: 80 },
  theme:       { mode: 'dark', source: 'cyberpunk' },
  nodes:       [],
  edges:       [],
  animations:  { intro: 'dolly-in', idle: 'slow-orbit', hover: 'pulse' },
  effects:     { bloom: 2.2, glow: 0.5, particles: true, fog: 0.0018 },
  particles:   { perEdge: 4, speed: 0.006, size: 2.5 },
  interaction: { hover: true, click: true, drag: true, search: true },
  metadata:    { context: 'test-network-2', generatedAt: new Date().toISOString() }
};

// ── Cyberpunk Palette ────────────────────────────────────────────
const nodeColors = {
  HUB:    '#ff00ff',    // magenta
  CLIENT: '#00ff88',    // green
  SERVER: '#ffff00',    // yellow
  THREAT: '#ff3333',    // red
  CORE:   '#ffffff',    // white (central node)
  default:'#ff00ff'
};

const edgeColorByType = {
  high:    '#00ff88',
  medium:  '#ffff00',
  low:     '#ff00ff60',
  threat:  '#ff3333'
};

// ── Data Model ───────────────────────────────────────────────────
function buildNetworkData() {
  // Core node
  const coreNode = { id: 'CORE-01', name: 'CENTRAL RELAY', type: 'CORE', val: 12, status: 'ACTIVE', load: 72, uptime: 2847, security: 95, threat: 5 };

  // HUB nodes (backbone)
  const hubs = [
    { id: 'HUB-01', name: 'NEON NODE ALPHA', type: 'HUB', val: 8, status: 'ACTIVE', load: 45, uptime: 1203, security: 88, threat: 12 },
    { id: 'HUB-02', name: 'CYBER NODE BETA', type: 'HUB', val: 8, status: 'ACTIVE', load: 61, uptime: 984, security: 92, threat: 8 },
    { id: 'HUB-03', name: 'PULSE NODE GAMMA', type: 'HUB', val: 7, status: 'ACTIVE', load: 38, uptime: 756, security: 76, threat: 24 },
    { id: 'HUB-04', name: 'MATRIX NODE DELTA', type: 'HUB', val: 7, status: 'ACTIVE', load: 55, uptime: 543, security: 81, threat: 19 }
  ];

  // SERVER nodes
  const servers = [
    { id: 'SRV-01', name: 'DATA FORGE 01', type: 'SERVER', val: 5, status: 'ACTIVE', load: 82, uptime: 1892, security: 90, threat: 10 },
    { id: 'SRV-02', name: 'DATA FORGE 02', type: 'SERVER', val: 5, status: 'ACTIVE', load: 67, uptime: 1654, security: 85, threat: 15 },
    { id: 'SRV-03', name: 'CRYPTO VAULT 01', type: 'SERVER', val: 6, status: 'ACTIVE', load: 91, uptime: 2103, security: 97, threat: 3 },
    { id: 'SRV-04', name: 'CRYPTO VAULT 02', type: 'SERVER', val: 6, status: 'ACTIVE', load: 78, uptime: 1876, security: 94, threat: 6 },
    { id: 'SRV-05', name: 'NEURAL CORE 01', type: 'SERVER', val: 5, status: 'ACTIVE', load: 54, uptime: 987, security: 89, threat: 11 },
    { id: 'SRV-06', name: 'NEURAL CORE 02', type: 'SERVER', val: 5, status: 'ACTIVE', load: 49, uptime: 876, security: 91, threat: 9 },
    { id: 'SRV-07', name: 'GRID CONTROL 01', type: 'SERVER', val: 4, status: 'ACTIVE', load: 33, uptime: 654, security: 78, threat: 22 },
    { id: 'SRV-08', name: 'GRID CONTROL 02', type: 'SERVER', val: 4, status: 'ACTIVE', load: 41, uptime: 543, security: 82, threat: 18 }
  ];

  // CLIENT nodes
  const clients = [
    { id: 'CLI-01', name: 'TERMINAL A1', type: 'CLIENT', val: 3, status: 'ACTIVE', load: 22, uptime: 432, security: 75, threat: 25 },
    { id: 'CLI-02', name: 'TERMINAL A2', type: 'CLIENT', val: 3, status: 'ACTIVE', load: 18, uptime: 321, security: 70, threat: 30 },
    { id: 'CLI-03', name: 'TERMINAL B1', type: 'CLIENT', val: 3, status: 'ACTIVE', load: 35, uptime: 543, security: 88, threat: 12 },
    { id: 'CLI-04', name: 'TERMINAL B2', type: 'CLIENT', val: 3, status: 'ACTIVE', load: 28, uptime: 432, security: 72, threat: 28 },
    { id: 'CLI-05', name: 'WORKSTATION C1', type: 'CLIENT', val: 4, status: 'ACTIVE', load: 56, uptime: 765, security: 94, threat: 6 },
    { id: 'CLI-06', name: 'WORKSTATION C2', type: 'CLIENT', val: 4, status: 'ACTIVE', load: 44, uptime: 654, security: 86, threat: 14 },
    { id: 'CLI-07', name: 'MOBILE NODE M1', type: 'CLIENT', val: 2, status: 'ACTIVE', load: 15, uptime: 123, security: 68, threat: 32 },
    { id: 'CLI-08', name: 'MOBILE NODE M2', type: 'CLIENT', val: 2, status: 'ACTIVE', load: 21, uptime: 234, security: 71, threat: 29 },
    { id: 'CLI-09', name: 'EDGE DEVICE E1', type: 'CLIENT', val: 2, status: 'ACTIVE', load: 11, uptime: 98, security: 62, threat: 38 },
    { id: 'CLI-10', name: 'EDGE DEVICE E2', type: 'CLIENT', val: 2, status: 'ACTIVE', load: 9, uptime: 76, security: 58, threat: 42 },
    { id: 'CLI-11', name: 'IOT SENSOR I1', type: 'CLIENT', val: 2, status: 'ACTIVE', load: 7, uptime: 54, security: 55, threat: 45 },
    { id: 'CLI-12', name: 'IOT SENSOR I2', type: 'CLIENT', val: 2, status: 'ACTIVE', load: 6, uptime: 43, security: 52, threat: 48 }
  ];

  // THREAT nodes
  const threats = [
    { id: 'THR-01', name: 'INTRUDER ALPHA', type: 'THREAT', val: 5, status: 'ACTIVE', load: 0, uptime: 0, security: 0, threat: 95 },
    { id: 'THR-02', name: 'MALWARE SIGMA', type: 'THREAT', val: 4, status: 'ACTIVE', load: 0, uptime: 0, security: 0, threat: 88 },
    { id: 'THR-03', name: 'TROJAN BETA', type: 'THREAT', val: 4, status: 'ACTIVE', load: 0, uptime: 0, security: 0, threat: 76 },
    { id: 'THR-04', name: 'DDoS VECTOR', type: 'THREAT', val: 3, status: 'ACTIVE', load: 0, uptime: 0, security: 0, threat: 65 }
  ];

  network.nodes = [coreNode, ...hubs, ...servers, ...clients, ...threats];

  // Build edges
  const edges = [];

  // Core to hubs
  hubs.forEach((hub, i) => {
    edges.push({ source: 'CORE-01', target: hub.id, value: 10, kind: 'high' });
  });

  // Hubs to servers
  const hubToServers = [
    ['HUB-01', ['SRV-01', 'SRV-03']],
    ['HUB-02', ['SRV-02', 'SRV-04']],
    ['HUB-03', ['SRV-05', 'SRV-07']],
    ['HUB-04', ['SRV-06', 'SRV-08']]
  ];
  hubToServers.forEach(([hubId, srvIds]) => {
    srvIds.forEach(srvId => {
      edges.push({ source: hubId, target: srvId, value: 7, kind: 'high' });
    });
  });

  // Servers to clients (grouped)
  const srvToClients = [
    ['SRV-01', ['CLI-01', 'CLI-02', 'CLI-03']],
    ['SRV-02', ['CLI-04', 'CLI-05']],
    ['SRV-03', ['CLI-06', 'CLI-07']],
    ['SRV-04', ['CLI-08', 'CLI-09', 'CLI-10']],
    ['SRV-05', ['CLI-11']],
    ['SRV-06', ['CLI-12']]
  ];
  srvToClients.forEach(([srvId, cliIds]) => {
    cliIds.forEach(cliId => {
      edges.push({ source: srvId, target: cliId, value: 4, kind: 'medium' });
    });
  });

  // Hub interconnections
  edges.push({ source: 'HUB-01', target: 'HUB-02', value: 6, kind: 'high' });
  edges.push({ source: 'HUB-02', target: 'HUB-03', value: 5, kind: 'high' });
  edges.push({ source: 'HUB-03', target: 'HUB-04', value: 5, kind: 'high' });
  edges.push({ source: 'HUB-04', target: 'HUB-01', value: 6, kind: 'high' });
  edges.push({ source: 'HUB-01', target: 'HUB-03', value: 4, kind: 'medium' });
  edges.push({ source: 'HUB-02', target: 'HUB-04', value: 4, kind: 'medium' });

  // Threat connections (targetting specific nodes)
  edges.push({ source: 'THR-01', target: 'SRV-01', value: 3, kind: 'threat' });
  edges.push({ source: 'THR-01', target: 'SRV-02', value: 3, kind: 'threat' });
  edges.push({ source: 'THR-02', target: 'CLI-04', value: 3, kind: 'threat' });
  edges.push({ source: 'THR-02', target: 'CLI-09', value: 3, kind: 'threat' });
  edges.push({ source: 'THR-03', target: 'HUB-03', value: 2, kind: 'threat' });
  edges.push({ source: 'THR-03', target: 'SRV-05', value: 2, kind: 'threat' });
  edges.push({ source: 'THR-04', target: 'SRV-07', value: 2, kind: 'threat' });
  edges.push({ source: 'THR-04', target: 'SRV-08', value: 2, kind: 'threat' });

  network.edges = edges;
  return network;
}

// ── CSS Variable Reader ───────────────────────────────────────────
function css(varName) {
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}

// ── Node Mesh Builder ─────────────────────────────────────────────
function buildNodeMesh(node) {
  const color = new THREE.Color(nodeColors[node.type] || nodeColors.default);
  const size = node.val ?? 4;
  const group = new THREE.Group();

  // Geometry selector per type
  let geo;
  switch (node.type) {
    case 'CORE':
      geo = new THREE.OctahedronGeometry(size, 0);
      break;
    case 'HUB':
      geo = new THREE.OctahedronGeometry(size, 1);
      break;
    case 'SERVER':
      geo = new THREE.BoxGeometry(size * 1.4, size * 1.4, size * 1.4);
      break;
    case 'THREAT':
      geo = new THREE.TetrahedronGeometry(size * 1.5, 0);
      break;
    default: // CLIENT
      geo = new THREE.SphereGeometry(size, 16, 16);
  }

  // Core mesh with emissive glow
  const coreMat = new THREE.MeshPhongMaterial({
    color,
    emissive: color,
    emissiveIntensity: node.type === 'THREAT' ? 0.9 : 0.6,
    shininess: node.type === 'THREAT' ? 200 : 120,
    transparent: true,
    opacity: node.type === 'THREAT' ? 0.9 : 0.95
  });
  group.add(new THREE.Mesh(geo, coreMat));

  // Outer glow sphere
  const glowSize = node.type === 'THREAT' ? size * 2.5 : size * 2;
  const glowMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: node.type === 'THREAT' ? 0.25 : 0.18,
    side: THREE.BackSide
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(glowSize, 16, 16), glowMat));

  // Hub ring (rotate for HUB and CORE)
  if (node.type === 'CORE' || node.type === 'HUB') {
    const ringGeo = new THREE.TorusGeometry(size * 2.8, 0.3, 8, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
  }

  // Threat spinning spikes
  if (node.type === 'THREAT') {
    for (let i = 0; i < 4; i++) {
      const spikeGeo = new THREE.CylinderGeometry(0.1, 0.05, size * 3, 4);
      const spikeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3333'), transparent: true, opacity: 0.6 });
      const spike = new THREE.Mesh(spikeGeo, spikeMat);
      const angle = (i / 4) * Math.PI * 2;
      spike.position.set(Math.cos(angle) * size * 2, 0, Math.sin(angle) * size * 2);
      spike.rotation.z = Math.PI / 2;
      spike.rotation.y = angle;
      group.add(spike);
    }
  }

  group.userData = { node, baseColor: color.clone(), pulsePhase: Math.random() * Math.PI * 2 };

  // Store reference for hover
  group._nodeId = node.id;

  return group;
}

// ── Graph Instance ────────────────────────────────────────────────
let graph;
let composer;
let controls;

function initGraph() {
  graph = ForceGraph3D({ controlType: 'orbit' })(
    document.getElementById('graph-container')
  )
  .graphData({ nodes: network.nodes, links: network.edges })
  .backgroundColor('rgba(0,0,0,0)')
  .showNavInfo(false)
  .nodeId('id')
  .nodeVal(d => d.val ?? 4)
  .nodeColor(d => nodeColors[d.type] || nodeColors.default)
  .nodeOpacity(1)
  .nodeRelSize(6)
  .nodeThreeObject(buildNodeMesh)
  .nodeThreeObjectExtend(false)
  .linkColor(link => {
    if (link.kind === 'threat') return edgeColorByType.threat;
    return edgeColorByType[link.kind] || edgeColorByType.low;
  })
  .linkOpacity(link => link.kind === 'threat' ? 0.8 : 0.5)
  .linkWidth(link => link.kind === 'threat' ? 2.5 : 1.5 + link.value * 0.15)
  .linkCurvature(0.12)
  .linkDirectionalParticles(network.particles.perEdge)
  .linkDirectionalParticleWidth(network.particles.size)
  .linkDirectionalParticleSpeed(network.particles.speed)
  .linkDirectionalParticleColor(link => {
    if (link.kind === 'threat') return '#ff3333';
    if (link.kind === 'high') return '#00ff88';
    return '#ffff00';
  })
  .warmupTicks(150)
  .cooldownTicks(200)
  .onNodeHover(onHover)
  .onNodeClick(onNodeClick);

  controls = graph.controls();

  // Fog
  graph.scene().fog = new THREE.FogExp2(0x000000, network.effects.fog);

  // Bloom postprocessing
  setupBloom();

  // Ambient particles (star dust)
  setupAmbientParticles();

  // Camera intro
  cinematicIntro();

  // Idle drift
  startIdleDrift();

  // Per-frame pulse animation
  startPulseLoop();

  // Update metrics
  updateMetrics();

  // Update timestamp
  updateTimestamp();
  setInterval(updateTimestamp, 1000);
}

// ── Bloom Setup ───────────────────────────────────────────────────
function setupBloom() {
  const renderer = graph.renderer();
  const scene    = graph.scene();
  const camera   = graph.camera();

  composer = new THREE.EffectComposer(renderer);
  composer.addPass(new THREE.RenderPass(scene, camera));
  composer.addPass(new THREE.UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    network.effects.bloom,   // strength 2.2
    0.5,                     // radius
    0.15                     // threshold
  ));

  graph.postProcessingComposer = composer;
}

// ── Ambient Particles ─────────────────────────────────────────────
function setupAmbientParticles() {
  const scene = graph.scene();
  const starGeo = new THREE.BufferGeometry();
  const stars = new Float32Array(2000 * 3);
  for (let i = 0; i < stars.length; i++) stars[i] = (Math.random() - 0.5) * 2500;
  starGeo.setAttribute('position', new THREE.BufferAttribute(stars, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xff00ff, size: 0.6, transparent: true, opacity: 0.5
  })));
}

// ── Hover / Highlight Cascade ─────────────────────────────────────
const highlightNodes = new Set();
const highlightLinks = new Set();

function onHover(node) {
  highlightNodes.clear();
  highlightLinks.clear();

  document.body.style.cursor = node ? 'pointer' : 'grab';

  if (node) {
    highlightNodes.add(node);
    graph.graphData().links.forEach(l => {
      if (l.source === node || l.target === node || l.source.id === node.id || l.target.id === node.id) {
        highlightLinks.add(l);
        highlightNodes.add(l.source === node ? l.target : (l.source.id === node.id ? l.target : l.source));
        highlightNodes.add(l.source === node ? l.source : (l.target.id === node.id ? l.source : l.target));
      }
    });
  }

  graph
    .nodeColor(n => {
      if (highlightNodes.size === 0) return nodeColors[n.type] || nodeColors.default;
      return highlightNodes.has(n) ? (nodeColors[n.type] || nodeColors.default) : '#333333';
    })
    .linkWidth(l => highlightLinks.has(l) ? 4 : 1.5)
    .linkOpacity(l => highlightLinks.has(l) ? 0.9 : 0.15)
    .linkDirectionalParticles(l => highlightLinks.has(l) ? 8 : network.particles.perEdge);
}

// ── Node Click → Detail Panel ────────────────────────────────────
function onNodeClick(node) {
  if (!node) return;

  const panel = document.getElementById('cp-node-panel');

  // Populate panel
  document.getElementById('cp-detail-id').textContent = node.id;
  document.getElementById('cp-detail-type-badge').textContent = node.type;

  const badgeColors = {
    CORE:   '#ffffff',
    HUB:    '#ff00ff',
    SERVER: '#ffff00',
    CLIENT: '#00ff88',
    THREAT: '#ff3333'
  };
  document.getElementById('cp-detail-type-badge').style.color = badgeColors[node.type] || '#ff00ff';
  document.getElementById('cp-detail-type-badge').style.borderColor = badgeColors[node.type] || '#ff00ff';
  document.getElementById('cp-detail-type-badge').style.textShadow = `0 0 8px ${badgeColors[node.type] || '#ff00ff'}`;

  document.getElementById('cp-detail-status').textContent = node.status;
  document.getElementById('cp-detail-status').style.color = node.status === 'ACTIVE' ? '#00ff88' : '#ff3333';

  const connCount = graph.graphData().links.filter(
    l => l.source.id === node.id || l.target.id === node.id
  ).length;
  document.getElementById('cp-detail-connections').textContent = connCount;
  document.getElementById('cp-detail-load').textContent = (node.load ?? 0) + '%';
  document.getElementById('cp-detail-uptime').textContent = formatUptime(node.uptime ?? 0);

  document.getElementById('cp-detail-security-bar').style.width = (node.security ?? 0) + '%';
  document.getElementById('cp-detail-security-value').textContent = (node.security ?? 0) + '%';
  document.getElementById('cp-detail-threat-bar').style.width = (node.threat ?? 0) + '%';
  document.getElementById('cp-detail-threat-value').textContent = (node.threat ?? 0) + '%';

  // Focus camera on node
  focusNode(node);

  // Show panel with Framer Motion
  showNodePanel();
}

function formatUptime(hours) {
  if (hours === 0) return '—';
  if (hours < 24) return hours + 'h';
  const days = Math.floor(hours / 24);
  const h = hours % 24;
  return days + 'd ' + h + 'h';
}

// ── Panel Visibility ──────────────────────────────────────────────
function showNodePanel() {
  const panel = document.getElementById('cp-node-panel');
  if (typeof window.Motion !== 'undefined') {
    const { animate } = window.Motion;
    panel.style.display = 'flex';
    animate(panel, { x: [30, 0], opacity: [0, 1] }, { duration: 0.35, ease: [0.16, 1, 0.3, 1] });
  } else {
    panel.style.display = 'flex';
    panel.style.opacity = '1';
    panel.style.transform = 'translateX(0)';
  }
}

function hideNodePanel() {
  const panel = document.getElementById('cp-node-panel');
  if (typeof window.Motion !== 'undefined') {
    const { animate } = window.Motion;
    animate(panel, { x: [0, 30], opacity: [1, 0] }, { duration: 0.25, ease: 'easeIn' })
      .finished.then(() => { panel.style.display = 'none'; });
  } else {
    panel.style.display = 'none';
  }
}

// ── GSAP Camera ───────────────────────────────────────────────────
function cinematicIntro() {
  const cam = graph.camera();
  cam.position.set(0, 0, 20);

  gsap.to(cam.position, {
    x: 0, y: 50, z: 200,
    duration: 4,
    ease: 'power3.inOut',
    onUpdate: () => controls.update()
  });
}

let idleTween;
function startIdleDrift() {
  const radius = 200;
  idleTween = gsap.to({ angle: 0 }, {
    angle: Math.PI * 2,
    duration: 80,
    repeat: -1,
    ease: 'none',
    onUpdate: function () {
      const a = this.targets()[0].angle;
      graph.camera().position.set(Math.sin(a) * radius, 50 + Math.sin(a * 0.5) * 30, Math.cos(a) * radius);
      graph.camera().lookAt(0, 0, 0);
      controls.update();
    }
  });
}

function stopIdleDrift() {
  idleTween?.kill();
}

function focusNode(node) {
  stopIdleDrift();
  const cam = graph.camera();
  const targetPos = new THREE.Vector3(node.x ?? 0, node.y ?? 0, node.z ?? 0);
  const dir = targetPos.clone().normalize();
  const distance = 80;
  const camTarget = dir.clone().multiplyScalar(distance + 80);

  gsap.to(cam.position, {
    x: camTarget.x, y: camTarget.y, z: camTarget.z,
    duration: 1.5, ease: 'power2.inOut',
    onUpdate: () => controls.update(),
    onComplete: () => {
      // Resume idle after 3s
      setTimeout(startIdleDrift, 3000);
    }
  });

  gsap.to(controls.target, {
    x: node.x ?? 0, y: node.y ?? 0, z: node.z ?? 0,
    duration: 1.5, ease: 'power2.inOut',
    onUpdate: () => controls.update()
  });
}

// ── Pulse Loop ─────────────────────────────────────────────────────
function startPulseLoop() {
  function tick(time) {
    graph.scene().traverse(obj => {
      if (!obj.userData?.node) return;
      const p = obj.userData.pulsePhase;
      const base = nodeColors[obj.userData.node.type] || nodeColors.default;
      const s = 1 + 0.06 * Math.sin(time * 0.003 + p);
      obj.scale.setScalar(s);

      // Threat nodes pulse faster
      if (obj.userData.node.type === 'THREAT') {
        const s2 = 1 + 0.1 * Math.sin(time * 0.008 + p);
        obj.scale.setScalar(s2);
      }
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ── Search ────────────────────────────────────────────────────────
let searchTimeout;
document.getElementById('search-input')?.addEventListener('input', e => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    const query = e.target.value.trim().toLowerCase();
    if (!query) {
      // Reset all
      graph.nodeColor(d => nodeColors[d.type] || nodeColors.default);
      graph.nodeOpacity(1);
      return;
    }

    let matched = false;
    graph.nodeColor(d => {
      const match = d.name.toLowerCase().includes(query) || d.id.toLowerCase().includes(query);
      if (match) matched = true;
      return match ? (nodeColors[d.type] || nodeColors.default) : '#222222';
    });
    graph.nodeOpacity(d => {
      const match = d.name.toLowerCase().includes(query) || d.id.toLowerCase().includes(query);
      return match ? 1 : 0.15;
    });

    if (matched && typeof window.Motion !== 'undefined') {
      const { animate } = window.Motion;
      animate('.cp-search-input', { boxShadow: ['0 0 12px #ff00ff', '0 0 24px #ff00ff', '0 0 12px #ff00ff'] }, { duration: 0.8 });
    }
  }, 250);
});

// ── Layout Buttons ────────────────────────────────────────────────
document.querySelectorAll('.cp-control-btn[data-layout]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cp-control-btn[data-layout]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const engine = btn.dataset.layout;
    if (engine === 'force') {
      // Reset pinned positions
      network.nodes.forEach(n => { n.fx = null; n.fy = null; n.fz = null; });
      graph.graphData({ nodes: network.nodes, links: network.edges });
    } else {
      applyELKLayout(engine);
    }
  });
});

// ── ELK Layout ────────────────────────────────────────────────────
async function applyELKLayout(engine) {
  const elk = new ELK();
  const elkGraph = {
    id: 'root',
    layoutOptions: {
      'elk.algorithm': engine,
      'elk.layered.spacing.nodeNodeBetweenLayers': '80',
      'elk.spacing.nodeNode': '60',
      'elk.direction': 'DOWN'
    },
    children: network.nodes.map(n => ({ id: n.id, width: 30, height: 30 })),
    edges: network.edges.map((e, i) => ({
      id: 'e' + i, sources: [e.source], targets: [e.target]
    }))
  };

  const result = await elk.layout(elkGraph);
  const byId = Object.fromEntries(network.nodes.map(n => [n.id, n]));

  const offsetX = -result.width / 2;
  const offsetY = -result.height / 2;

  result.children.forEach(c => {
    const node = byId[c.id];
    if (node) {
      node.fx = c.x + offsetX;
      node.fy = c.y + offsetY;
      node.fz = (Math.random() - 0.5) * 30;
    }
  });

  graph.graphData({ nodes: network.nodes, links: network.edges });
}

// ── Export Buttons ────────────────────────────────────────────────
document.getElementById('cp-btn-png')?.addEventListener('click', () => {
  const renderer = graph.renderer();
  renderer.render(graph.scene(), graph.camera());
  renderer.domElement.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'test-network-2.png';
    a.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
});

document.getElementById('cp-btn-json')?.addEventListener('click', () => {
  const data = {
    metadata: network.metadata,
    nodes: network.nodes,
    edges: network.edges,
    camera: {
      position: {
        x: graph.camera().position.x,
        y: graph.camera().position.y,
        z: graph.camera().position.z
      }
    }
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'test-network-2.json';
  a.click();
  URL.revokeObjectURL(url);
});

// ── Fullscreen ────────────────────────────────────────────────────
document.getElementById('cp-btn-fullscreen')?.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

// ── Reset Camera ─────────────────────────────────────────────────
document.getElementById('cp-btn-reset')?.addEventListener('click', () => {
  stopIdleDrift();
  const cam = graph.camera();
  gsap.to(cam.position, { x: 0, y: 50, z: 200, duration: 1.5, ease: 'power2.inOut',
    onUpdate: () => controls.update(), onComplete: startIdleDrift });
  gsap.to(controls.target, { x: 0, y: 0, z: 0, duration: 1.5, ease: 'power2.inOut',
    onUpdate: () => controls.update() });
});

// ── Close Panel ───────────────────────────────────────────────────
document.getElementById('cp-close-panel')?.addEventListener('click', hideNodePanel);

// ── Focus / Isolate Buttons ───────────────────────────────────────
document.getElementById('cp-btn-focus')?.addEventListener('click', () => {
  // Re-focus currently selected node
  const id = document.getElementById('cp-detail-id')?.textContent;
  if (id) {
    const node = network.nodes.find(n => n.id === id);
    if (node) focusNode(node);
  }
});

document.getElementById('cp-btn-isolate')?.addEventListener('click', () => {
  const id = document.getElementById('cp-detail-id')?.textContent;
  if (!id) return;

  // Dim all except connected
  const connected = new Set([id]);
  graph.graphData().links.forEach(l => {
    if (l.source.id === id) connected.add(l.target.id);
    if (l.target.id === id) connected.add(l.source.id);
  });

  graph.nodeOpacity(n => connected.has(n.id) ? 1 : 0.08);
  graph.linkOpacity(l => (l.source.id === id || l.target.id === id) ? 0.9 : 0.05);
});

// ── Click on background → close panel ───────────────────────────
document.getElementById('graph-container')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('graph-container')) {
    hideNodePanel();
  }
});

// ── Update Metrics ───────────────────────────────────────────────
function updateMetrics() {
  const { animate } = window.Motion || {};
  const nodeCount = network.nodes.length;
  const edgeCount = network.edges.length;
  const threatCount = network.nodes.filter(n => n.type === 'THREAT').length;
  const throughput = Math.floor(Math.random() * 200 + 800); // Simulated TB/s

  document.getElementById('cp-node-count').textContent = nodeCount;
  document.getElementById('cp-edge-count').textContent = edgeCount;
  document.getElementById('cp-alert-count').textContent = threatCount;
  document.getElementById('cp-throughput').textContent = throughput + ' TB/s';

  // Animate counters if Motion available
  if (typeof window.Motion !== 'undefined' && animate) {
    // Fade in metrics on load
    animate('.cp-metric-item', { opacity: [0, 1], x: [-20, 0] },
      { delay: window.Motion.stagger?.(0.08) ?? 0, duration: 0.5, ease: 'easeOut' });
  }
}

// ── Timestamp ─────────────────────────────────────────────────────
function updateTimestamp() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('cp-timestamp').textContent = `${h}:${m}:${s}`;
}

// ── FPS Counter ────────────────────────────────────────────────────
let frameCount = 0;
let lastFpsTime = performance.now();
function updateFPS() {
  frameCount++;
  const now = performance.now();
  if (now - lastFpsTime >= 1000) {
    const fps = Math.round(frameCount * 1000 / (now - lastFpsTime));
    document.getElementById('cp-fps').textContent = 'FPS: ' + fps;
    frameCount = 0;
    lastFpsTime = now;
  }
  requestAnimationFrame(updateFPS);
}

// ── Resize Handler ────────────────────────────────────────────────
window.addEventListener('resize', () => {
  graph.width(window.innerWidth).height(window.innerHeight);
  composer?.setSize(window.innerWidth, window.innerHeight);
});

// ── Loading Screen ────────────────────────────────────────────────
function hideLoadingScreen(msg) {
  const loader = document.getElementById('cp-loading-screen');
  if (msg) {
    document.getElementById('cp-loading-status').textContent = msg;
    setTimeout(() => loader.classList.add('hidden'), 600);
  } else {
    loader.classList.add('hidden');
  }
}

// ── Init ──────────────────────────────────────────────────────────
window.addEventListener('load', () => {
  const loader = document.getElementById('cp-loading-screen');
  try {
    buildNetworkData();
    document.getElementById('cp-loading-status').textContent = 'BUILDING GRAPH...';
    initGraph();
    document.getElementById('cp-loading-status').textContent = 'APPLYING CYBERPUNK EFFECTS...';
    updateFPS();
    setTimeout(() => hideLoadingScreen(), 1200);
  } catch (err) {
    console.error('Init failed:', err);
    document.getElementById('cp-loading-status').textContent = 'ERROR: ' + err.message;
    loader.style.background = '#0a0015';
    loader.style.display = 'flex';
  }
});