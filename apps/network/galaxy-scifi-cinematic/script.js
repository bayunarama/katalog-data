/* ═══════════════════════════════════════════════════════════════
   GALAXY SCI-FI CINEMATIC — Network Visualization
   ForceGraph3D + ELK.js + GSAP + Framer Motion
   Tier: Cinematic (≤500 nodes — full effects)
   ═══════════════════════════════════════════════════════════════ */

const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

// ─── NODE COLORS (from design system tokens) ──────────────────
const nodeColors = {
  CORE:     () => css('--accen t-cyan'),
  STAR:     () => css('--accent-gold'),
  STATION:  () => css('--accent-purple'),
  PLANET:   () => css('--accent-blue'),
  SHIP:     () => css('--accent-green'),
  WORMHOLE: () => css('--secondary-bold') || css('--accent-purple'),
  MOON:     () => css('--quaternary-soft') || css('--accent-blue'),
  ASTEROID: () => css('--muted-foreground') || css('--text-soft'),
};

// ─── NETWORK DATA — STAR EMPIRE TOPOLOGY ──────────────────────
const network = {
  renderer: { bloom: true, fog: true, antialias: true },
  camera:   { position: { x: 0, y: 60, z: 280 }, fov: 60 },
  layout:   { engine: 'force', spacing: 80 },
  theme:    { mode: 'dark', source: 'design-system' },
  effects:  { bloom: 1.6, glow: 0.4, particles: true, fog: 0.0012 },
  particles:{ perEdge: 3, speed: 0.008, size: 2.2 },
  interaction: { hover: true, click: true, drag: true, search: true },

  nodes: [
    // Core — the galactic hub
    { id: 'nexus',    name: 'NEXUS PRIME',     type: 'CORE',     val: 22 },

    // Star systems
    { id: 'alpha',    name: 'ALPHA CENTAURI',  type: 'STAR',     val: 14 },
    { id: 'sirius',   name: 'SIRIUS B',        type: 'STAR',     val: 13 },
    { id: 'vega',     name: 'VEGA',            type: 'STAR',     val: 12 },
    { id: 'polaris',  name: 'POLARIS',         type: 'STAR',     val: 13 },
    { id: 'rigel',    name: 'RIGEL',           type: 'STAR',     val: 11 },
    { id: 'arcturus', name: 'ARCTURUS',        type: 'STAR',     val: 12 },

    // Stations
    { id: 'ds9',      name: 'DEEPSPACE-9',     type: 'STATION',  val: 10 },
    { id: 'orbital',  name: 'ORBITAL ARK',     type: 'STATION',  val: 9 },
    { id: 'nebport',  name: 'NEBULA PORT',     type: 'STATION',  val: 8 },
    { id: 'citadel',  name: 'CITADEL',         type: 'STATION',  val: 11 },

    // Planets
    { id: 'earth',    name: 'EARTH OUTPOST',   type: 'PLANET',   val: 9 },
    { id: 'mars',     name: 'MARS COLONY',     type: 'PLANET',   val: 8 },
    { id: 'titan',    name: 'TITAN BASE',      type: 'PLANET',   val: 7 },
    { id: 'europa',   name: 'EUROPA LAB',      type: 'PLANET',   val: 7 },
    { id: 'kepler',   name: 'KEPLER-22B',      type: 'PLANET',   val: 8 },

    // Moons
    { id: 'luna',     name: 'LUNA MINE',       type: 'MOON',     val: 5 },
    { id: 'phobos',   name: 'PHOBOS',          type: 'MOON',     val: 4 },
    { id: 'callisto', name: 'CALLISTO III',    type: 'MOON',     val: 5 },
    { id: 'ganymede', name: 'GANYMEDE',        type: 'MOON',     val: 5 },

    // Ships
    { id: 'enterprise', name: 'USS ENTERPRISE', type: 'SHIP',    val: 6 },
    { id: 'resolve',    name: 'HMS RESOLVE',    type: 'SHIP',    val: 5 },
    { id: 'cargo',      name: 'CARGO HAULER',   type: 'SHIP',    val: 4 },
    { id: 'scout',      name: 'SCOUT PROBE',    type: 'SHIP',    val: 3 },
    { id: 'voyager',    name: 'VOYAGER',        type: 'SHIP',    val: 5 },

    // Wormholes
    { id: 'wh-alpha', name: 'WORMHOLE α',      type: 'WORMHOLE', val: 8 },
    { id: 'wh-beta',  name: 'WORMHOLE β',      type: 'WORMHOLE', val: 7 },

    // Asteroids
    { id: 'belt-1',   name: 'ASTEROID BELT A', type: 'ASTEROID', val: 4 },
    { id: 'belt-2',   name: 'KUIPER FIELD',    type: 'ASTEROID', val: 4 },
  ],

  edges: [
    // Nexus → star systems
    { source: 'nexus', target: 'alpha',    value: 8 },
    { source: 'nexus', target: 'sirius',   value: 7 },
    { source: 'nexus', target: 'vega',     value: 6 },
    { source: 'nexus', target: 'polaris',  value: 8 },
    { source: 'nexus', target: 'rigel',    value: 5 },
    { source: 'nexus', target: 'arcturus', value: 6 },
    { source: 'nexus', target: 'citadel',  value: 7 },

    // Stars ↔ stations
    { source: 'alpha',    target: 'orbital', value: 5 },
    { source: 'sirius',   target: 'ds9',     value: 6 },
    { source: 'vega',     target: 'nebport', value: 4 },
    { source: 'polaris',  target: 'citadel', value: 6 },
    { source: 'arcturus', target: 'orbital', value: 4 },

    // Stars → planets
    { source: 'alpha',    target: 'earth',  value: 5 },
    { source: 'sirius',   target: 'mars',   value: 4 },
    { source: 'vega',     target: 'titan',  value: 4 },
    { source: 'polaris',  target: 'europa', value: 3 },
    { source: 'rigel',    target: 'kepler', value: 4 },

    // Planets ↔ moons
    { source: 'earth',  target: 'luna',     value: 3 },
    { source: 'mars',   target: 'phobos',   value: 2 },
    { source: 'titan',  target: 'callisto', value: 3 },
    { source: 'europa', target: 'ganymede', value: 3 },

    // Stations ↔ ships
    { source: 'ds9',     target: 'enterprise', value: 4 },
    { source: 'orbital', target: 'resolve',    value: 3 },
    { source: 'nebport', target: 'cargo',      value: 2 },
    { source: 'citadel', target: 'voyager',    value: 4 },
    { source: 'ds9',     target: 'scout',      value: 2 },

    // Wormholes ↔ stars
    { source: 'wh-alpha', target: 'alpha',  value: 6 },
    { source: 'wh-alpha', target: 'vega',   value: 5 },
    { source: 'wh-beta',  target: 'sirius', value: 6 },
    { source: 'wh-beta',  target: 'rigel',  value: 4 },
    { source: 'wh-alpha', target: 'nexus',  value: 4 },
    { source: 'wh-beta',  target: 'nexus',  value: 4 },

    // Asteroid belts
    { source: 'belt-1', target: 'alpha',   value: 2 },
    { source: 'belt-1', target: 'earth',   value: 2 },
    { source: 'belt-2', target: 'polaris', value: 2 },
    { source: 'belt-2', target: 'ds9',     value: 2 },

    // Star cross-links (constellation feel)
    { source: 'alpha',   target: 'sirius',   value: 3 },
    { source: 'sirius',  target: 'vega',     value: 3 },
    { source: 'vega',    target: 'polaris',  value: 2 },
    { source: 'polaris', target: 'arcturus', value: 3 },
    { source: 'arcturus',target: 'rigel',    value: 2 },

    // Inter-station mesh
    { source: 'orbital', target: 'ds9',     value: 3 },
    { source: 'ds9',     target: 'citadel', value: 3 },
    { source: 'nebport', target: 'citadel', value: 2 },
  ],

  metadata: { context: 'galaxy-scifi-cinematic', generatedAt: new Date().toISOString() },
};

// ─── STATE ────────────────────────────────────────────────────
const state = {
  graph: null,
  scene: null,
  camera: null,
  controls: null,
  renderer: null,
  composer: null,
  bloom: null,
  selected: null,
  autoOrbit: true,
  particles: true,
  glow: true,
  labels: false,
  idleTween: null,
  highlightNodes: new Set(),
  highlightLinks: new Set(),
  startTime: Date.now(),
  fps: { frames: 0, last: performance.now() },
};

// ═══════════════════════════════════════════════════════════════
// BOOTSTRAP
// ═══════════════════════════════════════════════════════════════
window.addEventListener('load', async () => {
  const loader = document.getElementById('loading');
  try {
    if (typeof ForceGraph3D === 'undefined') {
      throw new Error('ForceGraph3D missing — wrong CDN loaded');
    }
    if (typeof THREE === 'undefined') {
      throw new Error('THREE.js missing — load it before 3d-force-graph');
    }

    initGraph();
    setupBloom();
    setupAmbient();
    populateTopology();
    updateMetrics();
    setupInteractions();
    setupControls();
    cinematicIntro();
    startIdleDrift();
    startFpsLoop();
    setInterval(updateMetrics, 2200);

    setTimeout(() => loader.classList.add('hidden'), 1400);
  } catch (err) {
    console.error('[network-builder] init failed:', err);
    loader.innerHTML = `
      <div class="loading-inner">
        <div class="loading-title" style="color: var(--destructive, #ff4444)">INITIALIZATION FAILED</div>
        <div class="loading-sub">${err.message}</div>
        <div class="loading-sub" style="margin-top:24px">Check console for details</div>
      </div>`;
  }
});

// ═══════════════════════════════════════════════════════════════
// GRAPH INIT
// ═══════════════════════════════════════════════════════════════
function initGraph() {
  const container = document.getElementById('graph-container');

  state.graph = ForceGraph3D({ controlType: 'orbit' })
    (container)
    .graphData({ nodes: network.nodes, links: network.edges })
    .backgroundColor('rgba(0,0,0,0)')
    .showNavInfo(false)
    .nodeId('id')
    .nodeVal(d => d.val ?? 5)
    .nodeRelSize(5)
    .nodeOpacity(1)
    .nodeColor(d => (nodeColors[d.type]?.() || css('--accent-cyan')))
    .nodeLabel(d => `<div style="
        background: color-mix(in srgb, ${css('--space-deep')} 92%, transparent);
        border: 1px solid ${css('--accent-cyan')};
        color: ${css('--text-bright')};
        font-family: 'Orbitron', monospace; font-size: 11px;
        padding: 6px 10px; border-radius: 4px; letter-spacing: 1.5px;
        box-shadow: 0 0 16px color-mix(in srgb, ${css('--accent-cyan')} 40%, transparent);
      ">${d.name}</div>`)
    .nodeThreeObject(buildNodeMesh)
    .nodeThreeObjectExtend(false)
    .linkColor(() => css('--accent-cyan'))
    .linkOpacity(0.45)
    .linkWidth(l => 0.6 + (l.value || 1) * 0.18)
    .linkCurvature(0.18)
    .linkDirectionalParticles(network.particles.perEdge)
    .linkDirectionalParticleWidth(network.particles.size)
    .linkDirectionalParticleSpeed(network.particles.speed)
    .linkDirectionalParticleColor(() => css('--accent-cyan'))
    .warmupTicks(180)
    .cooldownTicks(220)
    .onNodeHover(onHover)
    .onNodeClick(onClick)
    .onBackgroundClick(onBackgroundClick);

  // tune forces for elegant spacing
  state.graph.d3Force('charge').strength(-340);
  state.graph.d3Force('link').distance(l => 60 + (10 - (l.value || 1)) * 3);
  state.graph.d3Force('center').strength(0.06);
  state.graph.d3VelocityDecay(0.42);

  // grab three.js handles
  state.scene    = state.graph.scene();
  state.camera   = state.graph.camera();
  state.controls = state.graph.controls();
  state.renderer = state.graph.renderer();

  // soft cinematic lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.35);
  state.scene.add(ambient);
  const cyan = new THREE.PointLight(new THREE.Color(css('--accent-cyan')), 1.5, 600);
  cyan.position.set(120, 100, 80);
  state.scene.add(cyan);
  const purple = new THREE.PointLight(new THREE.Color(css('--accent-purple')), 1.2, 600);
  purple.position.set(-120, -60, -80);
  state.scene.add(purple);

  // depth fog
  state.scene.fog = new THREE.FogExp2(new THREE.Color(css('--space-void')), network.effects.fog);
}

// ═══════════════════════════════════════════════════════════════
// NODE MESH — 3-layer holographic
// ═══════════════════════════════════════════════════════════════
function buildNodeMesh(node) {
  const colorStr = nodeColors[node.type]?.() || css('--accent-cyan');
  const color = new THREE.Color(colorStr || '#00f5ff'); // fallback only if token resolution fails
  const size = (node.val ?? 5) * 0.55;
  const group = new THREE.Group();

  // Core sphere — emissive
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(size, 28, 28),
    new THREE.MeshPhongMaterial({
      color, emissive: color, emissiveIntensity: 0.55,
      shininess: 120, transparent: true, opacity: 0.96,
    })
  );
  group.add(core);

  // Inner halo
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(size * 1.4, 20, 20),
    new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.22, side: THREE.BackSide,
    })
  );
  group.add(halo);

  // Outer glow
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(size * 2.2, 20, 20),
    new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.10, side: THREE.BackSide,
    })
  );
  group.add(glow);

  // Equatorial ring for hubs
  if (node.type === 'CORE' || node.type === 'STAR' || node.type === 'STATION' || node.type === 'WORMHOLE') {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(size * 2.6, 0.25, 8, 48),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })
    );
    ring.rotation.x = Math.PI / 2;
    group.add(ring);

    // Second tilted ring for the core
    if (node.type === 'CORE') {
      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(size * 3.2, 0.18, 6, 48),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4 })
      );
      ring2.rotation.x = Math.PI / 3;
      ring2.rotation.y = Math.PI / 4;
      group.add(ring2);
    }
  }

  group.userData = {
    node, core, halo, glow,
    baseColor: color.clone(),
    pulsePhase: Math.random() * Math.PI * 2,
    baseHaloOpacity: 0.22,
    baseGlowOpacity: 0.10,
  };
  return group;
}

// ═══════════════════════════════════════════════════════════════
// AMBIENT — starfield + dust particles
// ═══════════════════════════════════════════════════════════════
function setupAmbient() {
  // Starfield
  const STAR_COUNT = 1500;
  const positions = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i++) {
    const r = 800 + Math.random() * 1200;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const stars = new THREE.Points(geo, new THREE.PointsMaterial({
    color: new THREE.Color(css('--text-bright') || '#ffffff'),
    size: 1.6, transparent: true, opacity: 0.7,
    sizeAttenuation: true,
  }));
  state.scene.add(stars);

  // Cosmic dust closer to scene
  const DUST_COUNT = 600;
  const dustPos = new Float32Array(DUST_COUNT * 3);
  for (let i = 0; i < DUST_COUNT; i++) {
    dustPos[i * 3]     = (Math.random() - 0.5) * 800;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 400;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 800;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: new THREE.Color(css('--accent-cyan')),
    size: 1.1, transparent: true, opacity: 0.35,
    sizeAttenuation: true, blending: THREE.AdditiveBlending,
  }));
  state.scene.add(dust);
  state.dust = dust;

  // start node pulse loop
  requestAnimationFrame(animateScene);
}

// per-frame animation: node pulse + dust drift
function animateScene(t) {
  state.scene.traverse(obj => {
    if (!obj.userData?.node) return;
    const ud = obj.userData;
    const p = ud.pulsePhase;
    const scale = 1 + 0.04 * Math.sin(t * 0.0018 + p);
    obj.scale.setScalar(scale);
    if (ud.glow && !ud.highlighted) {
      ud.glow.material.opacity = ud.baseGlowOpacity + 0.04 * Math.sin(t * 0.0024 + p);
    }
  });
  if (state.dust) state.dust.rotation.y = t * 0.00004;
  requestAnimationFrame(animateScene);
}

// ═══════════════════════════════════════════════════════════════
// BLOOM POSTPROCESSING — via THREE classic globals
// ═══════════════════════════════════════════════════════════════
function setupBloom() {
  // 3d-force-graph exposes a postProcessingComposer hook. We attach passes.
  if (!state.graph.postProcessingComposer) return;
  const composer = state.graph.postProcessingComposer();
  if (!composer) return;

  // Load UnrealBloomPass dynamically — try multiple globals
  const Bloom = THREE.UnrealBloomPass;
  if (Bloom) {
    const bloom = new Bloom(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      network.effects.bloom, 0.55, 0.18
    );
    composer.addPass(bloom);
    state.bloom = bloom;
    state.composer = composer;
  } else {
    // Fallback: dynamically load postprocessing modules via <script>
    loadBloomFallback().then(B => {
      if (!B || !state.graph.postProcessingComposer()) return;
      const bloom = new B(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        network.effects.bloom, 0.55, 0.18
      );
      state.graph.postProcessingComposer().addPass(bloom);
      state.bloom = bloom;
    }).catch(() => console.warn('Bloom unavailable — scene runs without it.'));
  }
}

function loadBloomFallback() {
  return new Promise((resolve) => {
    const urls = [
      'https://unpkg.com/three@0.149.0/examples/js/postprocessing/UnrealBloomPass.js',
      'https://unpkg.com/three@0.149.0/examples/js/postprocessing/EffectComposer.js',
      'https://unpkg.com/three@0.149.0/examples/js/postprocessing/RenderPass.js',
      'https://unpkg.com/three@0.149.0/examples/js/postprocessing/ShaderPass.js',
      'https://unpkg.com/three@0.149.0/examples/js/shaders/LuminosityHighPassShader.js',
      'https://unpkg.com/three@0.149.0/examples/js/shaders/CopyShader.js',
    ];
    let loaded = 0;
    urls.forEach(u => {
      const s = document.createElement('script');
      s.src = u; s.async = false;
      s.onload = () => { if (++loaded === urls.length) resolve(THREE.UnrealBloomPass); };
      s.onerror = () => resolve(null);
      document.head.appendChild(s);
    });
  });
}

// ═══════════════════════════════════════════════════════════════
// CINEMATIC INTRO & IDLE DRIFT (GSAP)
// ═══════════════════════════════════════════════════════════════
function cinematicIntro() {
  state.camera.position.set(0, 10, 30);
  state.controls.target.set(0, 0, 0);
  gsap.to(state.camera.position, {
    x: network.camera.position.x,
    y: network.camera.position.y,
    z: network.camera.position.z,
    duration: 3.5, ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });

  // staggered HUD reveal via Framer Motion (if available)
  try {
    const M = window.Motion || window.motion;
    if (M?.animate) {
      M.animate('.panel, .hud-header, .control-bar, .corner',
        { opacity: [0, 1], y: [12, 0] },
        { delay: M.stagger ? M.stagger(0.08) : 0, duration: 0.6, ease: [0.16, 1, 0.3, 1] });
      M.animate('.metric',
        { opacity: [0, 1], y: [10, 0] },
        { delay: M.stagger ? M.stagger(0.05, { startDelay: 0.4 }) : 0.4, duration: 0.5 });
    }
  } catch (_) {}
}

function startIdleDrift() {
  const radius = Math.hypot(network.camera.position.x, network.camera.position.z) || 280;
  const yLevel = network.camera.position.y;
  state.idleTween = gsap.to({ a: 0 }, {
    a: Math.PI * 2,
    duration: 90,
    repeat: -1,
    ease: 'none',
    onUpdate: function () {
      if (!state.autoOrbit) return;
      const a = this.targets()[0].a;
      state.camera.position.x = Math.sin(a) * radius;
      state.camera.position.z = Math.cos(a) * radius;
      state.camera.position.y = yLevel + Math.sin(a * 0.5) * 18;
      state.camera.lookAt(state.controls.target);
      state.controls.update();
    }
  });
}

function focusNode(node) {
  state.autoOrbit = false;
  document.getElementById('btn-orbit').classList.remove('active');
  const dist = 90;
  const v = new THREE.Vector3(node.x, node.y, node.z);
  const dir = v.clone().normalize();
  const target = v.clone().add(dir.multiplyScalar(dist));
  gsap.to(state.camera.position, {
    x: target.x, y: target.y + 18, z: target.z,
    duration: 1.4, ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });
  gsap.to(state.controls.target, {
    x: node.x, y: node.y, z: node.z,
    duration: 1.4, ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });
}

// ═══════════════════════════════════════════════════════════════
// INTERACTIONS — hover cascade, click panel
// ═══════════════════════════════════════════════════════════════
function onHover(node) {
  document.body.style.cursor = node ? 'pointer' : 'default';
  state.highlightNodes.clear();
  state.highlightLinks.clear();

  if (node) {
    state.highlightNodes.add(node);
    network.edges.forEach(l => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (s === node.id || t === node.id) {
        state.highlightLinks.add(l);
        state.highlightNodes.add(s === node.id ? l.target : l.source);
      }
    });
  }

  // Update node colors (dim unrelated)
  state.graph
    .nodeColor(n => {
      if (state.highlightNodes.size === 0) return nodeColors[n.type]?.() || css('--accent-cyan');
      if (state.highlightNodes.has(n) || [...state.highlightNodes].some(h => (h.id || h) === n.id)) {
        return nodeColors[n.type]?.() || css('--accent-cyan');
      }
      return css('--text-faint');
    })
    .linkColor(l => state.highlightLinks.has(l) ? css('--accent-cyan') : css('--text-faint'))
    .linkOpacity(0.4)
    .linkWidth(l => state.highlightLinks.has(l) ? 2.4 : 0.6 + (l.value || 1) * 0.18)
    .linkDirectionalParticles(l => state.highlightLinks.has(l) ? 6 : (state.particles ? network.particles.perEdge : 0));
}

function onClick(node) {
  state.selected = node;
  showNodePanel(node);
  focusNode(node);
}

function onBackgroundClick() {
  hideNodePanel();
  state.selected = null;
  state.highlightNodes.clear();
  state.highlightLinks.clear();
  onHover(null);
}

// ═══════════════════════════════════════════════════════════════
// NODE PANEL — Framer Motion entrance
// ═══════════════════════════════════════════════════════════════
function showNodePanel(node) {
  const panel = document.getElementById('node-panel');
  const wasVisible = panel.classList.contains('visible');
  panel.classList.add('visible');

  // Color the icon box to match node type
  const c = nodeColors[node.type]?.() || css('--accent-cyan');
  document.getElementById('node-icon').style.color = c;
  document.getElementById('node-name').textContent = node.name;
  document.getElementById('node-type').textContent = node.type;
  document.getElementById('node-status').textContent = 'ONLINE';
  document.getElementById('node-status').style.color = css('--accent-green');

  const energy = Math.floor(60 + Math.random() * 38);
  const load   = Math.floor(15 + Math.random() * 55);
  const conn   = network.edges.filter(l => {
    const s = typeof l.source === 'object' ? l.source.id : l.source;
    const t = typeof l.target === 'object' ? l.target.id : l.target;
    return s === node.id || t === node.id;
  }).length;
  const transfer = Math.floor(120 + Math.random() * 880);

  document.getElementById('node-energy').textContent = energy + '%';
  document.getElementById('node-load').textContent = load + '%';
  document.getElementById('node-conn').textContent = conn;
  document.getElementById('node-transfer').textContent = transfer + ' MB/s';
  document.getElementById('node-coords').textContent =
    `${(node.x || 0).toFixed(0)}, ${(node.y || 0).toFixed(0)}, ${(node.z || 0).toFixed(0)}`;

  // Animate fill bars
  requestAnimationFrame(() => {
    document.getElementById('node-energy-bar').style.width = energy + '%';
    document.getElementById('node-load-bar').style.width = load + '%';
  });

  // Framer entrance (if first show)
  if (!wasVisible) {
    try {
      const M = window.Motion || window.motion;
      if (M?.animate) {
        M.animate(panel, { x: [40, 0], opacity: [0, 1] }, { duration: 0.4, ease: [0.16, 1, 0.3, 1] });
        M.animate('.node-stat', { opacity: [0, 1], x: [10, 0] },
          { delay: M.stagger ? M.stagger(0.05) : 0, duration: 0.35 });
      }
    } catch (_) {}
  }
}

function hideNodePanel() {
  const panel = document.getElementById('node-panel');
  if (!panel.classList.contains('visible')) return;
  try {
    const M = window.Motion || window.motion;
    if (M?.animate) {
      M.animate(panel, { x: [0, 40], opacity: [1, 0] }, { duration: 0.25, ease: 'easeIn' })
        .finished.then(() => panel.classList.remove('visible'));
      return;
    }
  } catch (_) {}
  panel.classList.remove('visible');
}

// ═══════════════════════════════════════════════════════════════
// TOPOLOGY LIST
// ═══════════════════════════════════════════════════════════════
function populateTopology() {
  const list = document.getElementById('topology-list');
  const grouped = {};
  network.nodes.forEach(n => {
    grouped[n.type] = grouped[n.type] || [];
    grouped[n.type].push(n);
  });
  const types = Object.keys(grouped).sort((a, b) => grouped[b].length - grouped[a].length);
  list.innerHTML = '';
  types.forEach(t => {
    const item = document.createElement('div');
    item.className = 'topology-item';
    item.innerHTML = `
      <div class="topology-dot" style="background:${nodeColors[t]?.() || css('--accent-cyan')};
        box-shadow: 0 0 8px ${nodeColors[t]?.() || css('--accent-cyan')}"></div>
      <span class="topology-name">${t}</span>
      <span class="topology-count">${grouped[t].length}</span>`;
    item.addEventListener('click', () => {
      // pulse all nodes of this type
      const first = grouped[t][0];
      if (first) focusNode(first);
      showNodePanel(first);
    });
    list.appendChild(item);
  });
}

// ═══════════════════════════════════════════════════════════════
// METRICS — animated counters
// ═══════════════════════════════════════════════════════════════
function updateMetrics() {
  setCounter('m-nodes', network.nodes.length);
  setCounter('m-links', network.edges.length);
  setCounter('m-tp',    400 + Math.floor(Math.random() * 600), ' TB/s');
  setCounter('m-lat',   3 + Math.floor(Math.random() * 18), 'ms');
  setCounter('m-health',95 + Math.floor(Math.random() * 5), '%');

  // stardate
  const now = new Date();
  const sd = (now.getFullYear() + (now.getMonth() + 1) / 12 + now.getDate() / 365).toFixed(3);
  document.getElementById('stardate').textContent = `STARDATE ${sd}`;
}

const counterCache = {};
function setCounter(id, target, suffix = '') {
  const el = document.getElementById(id);
  if (!el) return;
  const from = counterCache[id] ?? 0;
  counterCache[id] = target;
  try {
    const M = window.Motion || window.motion;
    if (M?.animate) {
      M.animate(from, target, {
        duration: 0.8, ease: 'easeOut',
        onUpdate: v => el.textContent = Math.round(v) + suffix,
      });
      return;
    }
  } catch (_) {}
  el.textContent = target + suffix;
}

// ═══════════════════════════════════════════════════════════════
// CONTROLS
// ═══════════════════════════════════════════════════════════════
function setupControls() {
  byId('node-close').onclick = onBackgroundClick;

  byId('btn-orbit').onclick = function () {
    state.autoOrbit = !state.autoOrbit;
    this.classList.toggle('active', state.autoOrbit);
  };

  byId('btn-zoom-in').onclick = () => {
    gsap.to(state.camera.position, {
      x: state.camera.position.x * 0.75,
      y: state.camera.position.y * 0.75,
      z: state.camera.position.z * 0.75,
      duration: 0.6, ease: 'power2.out',
      onUpdate: () => state.controls.update(),
    });
  };
  byId('btn-zoom-out').onclick = () => {
    gsap.to(state.camera.position, {
      x: state.camera.position.x * 1.35,
      y: state.camera.position.y * 1.35,
      z: state.camera.position.z * 1.35,
      duration: 0.6, ease: 'power2.out',
      onUpdate: () => state.controls.update(),
    });
  };
  byId('btn-reset').onclick = () => {
    state.autoOrbit = true;
    byId('btn-orbit').classList.add('active');
    gsap.to(state.camera.position, {
      x: network.camera.position.x, y: network.camera.position.y, z: network.camera.position.z,
      duration: 1.4, ease: 'power3.inOut',
      onUpdate: () => state.controls.update(),
    });
    gsap.to(state.controls.target, { x: 0, y: 0, z: 0, duration: 1.4, ease: 'power3.inOut' });
    onBackgroundClick();
  };

  byId('btn-particles').onclick = function () {
    state.particles = !state.particles;
    state.graph.linkDirectionalParticles(state.particles ? network.particles.perEdge : 0);
    this.classList.toggle('active', state.particles);
  };
  byId('btn-glow').onclick = function () {
    state.glow = !state.glow;
    if (state.bloom) state.bloom.strength = state.glow ? network.effects.bloom : 0;
    this.classList.toggle('active', state.glow);
  };
  byId('btn-labels').onclick = function () {
    state.labels = !state.labels;
    if (state.labels) {
      state.graph.nodeLabel(d => d.name);
    } else {
      state.graph.nodeLabel(d => `<div style="
        background: ${css('--space-deep')};
        border: 1px solid ${css('--accent-cyan')};
        color: ${css('--text-bright')};
        font-family: 'Orbitron', monospace; font-size: 11px;
        padding: 6px 10px; border-radius: 4px; letter-spacing: 1.5px;
      ">${d.name}</div>`);
    }
    this.classList.toggle('active', state.labels);
  };
  byId('btn-fullscreen').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  };
  byId('btn-export').onclick = () => {
    const canvas = state.renderer.domElement;
    canvas.toBlob(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `galaxy-scifi-cinematic-${Date.now()}.png`;
      a.click(); URL.revokeObjectURL(url);
    });
  };

  // Search
  const search = byId('search');
  search.addEventListener('input', () => {
    const q = search.value.trim().toUpperCase();
    if (!q) { onBackgroundClick(); return; }
    const match = network.nodes.find(n => n.name.toUpperCase().includes(q) || n.type.includes(q));
    if (match) { showNodePanel(match); focusNode(match); }
  });
  search.addEventListener('keydown', e => {
    if (e.key === 'Enter') e.preventDefault();
  });

  // Pause idle orbit on user interaction
  state.controls.addEventListener('start', () => {
    state.autoOrbit = false;
    byId('btn-orbit').classList.remove('active');
  });
}
const byId = id => document.getElementById(id);

// ═══════════════════════════════════════════════════════════════
// FPS + COORDINATES READOUT
// ═══════════════════════════════════════════════════════════════
function startFpsLoop() {
  const fpsEl = byId('fps');
  const coords = byId('coords').querySelectorAll('strong');
  function tick(t) {
    state.fps.frames++;
    if (t - state.fps.last >= 500) {
      const fps = Math.round((state.fps.frames * 1000) / (t - state.fps.last));
      fpsEl.textContent = fps;
      state.fps.frames = 0; state.fps.last = t;
    }
    if (state.camera) {
      coords[0].textContent = state.camera.position.x.toFixed(0);
      coords[1].textContent = state.camera.position.y.toFixed(0);
      coords[2].textContent = state.camera.position.z.toFixed(0);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ═══════════════════════════════════════════════════════════════
// INTERACTIONS HELPER (legacy stub for clarity)
// ═══════════════════════════════════════════════════════════════
function setupInteractions() {
  window.addEventListener('resize', () => {
    state.graph.width(window.innerWidth).height(window.innerHeight);
    state.composer?.setSize(window.innerWidth, window.innerHeight);
    state.bloom?.setSize?.(window.innerWidth, window.innerHeight);
  });
}
