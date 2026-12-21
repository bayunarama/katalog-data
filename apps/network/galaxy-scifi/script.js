/* ═══════════════════════════════════════════════════════════════
   GALAXY SCI-FI — Network Visualization Engine
   ForceGraph3D + Three.js + GSAP
   ═══════════════════════════════════════════════════════════════ */

// ═══════════════════════════════════════════════════════════════
// GLOBAL STATE
// ═══════════════════════════════════════════════════════════════

const state = {
  graph: null,
  selectedNode: null,
  autoRotate: true,
  showParticles: true,
  showGlow: true,
  showLabels: false,
  startTime: Date.now()
};

// ═══════════════════════════════════════════════════════════════
// NETWORK DATA — SCI-FI GALAXY
// ═══════════════════════════════════════════════════════════════

const networkData = {
  nodes: [
    // Core
    { id: 'core', name: 'NEXUS_PRIME', type: 'CORE', val: 20 },

    // Star Systems
    { id: 'star-1', name: 'ALPHA CENTAURI', type: 'STAR', val: 12 },
    { id: 'star-2', name: 'SIRIUS_PRIME', type: 'STAR', val: 11 },
    { id: 'star-3', name: 'VEGA_STATION', type: 'STAR', val: 10 },
    { id: 'star-4', name: 'POLARIS_HUB', type: 'STAR', val: 11 },
    { id: 'star-5', name: 'RIGEL_GATE', type: 'STAR', val: 9 },

    // Planets
    { id: 'planet-1', name: 'EARTH_OUTPOST', type: 'PLANET', val: 8 },
    { id: 'planet-2', name: 'MARS_COLONY', type: 'PLANET', val: 7 },
    { id: 'planet-3', name: 'TITAN_BASE', type: 'PLANET', val: 6 },
    { id: 'planet-4', name: 'EUROPA_LAB', type: 'PLANET', val: 6 },

    // Space Stations
    { id: 'station-1', name: 'ORBITAL_ISS', type: 'STATION', val: 7 },
    { id: 'station-2', name: 'DEEPSPACE_9', type: 'STATION', val: 8 },
    { id: 'station-3', name: 'NEBULA_PORT', type: 'STATION', val: 7 },

    // Ships
    { id: 'ship-1', name: 'USS_ENTERPRISE', type: 'SHIP', val: 5 },
    { id: 'ship-2', name: 'HMS_RESOLVE', type: 'SHIP', val: 4 },
    { id: 'ship-3', name: 'CARGO_FREIGHTER', type: 'SHIP', val: 3 },
    { id: 'ship-4', name: 'SCOUT_PROBE', type: 'SHIP', val: 2 },

    // Wormholes
    { id: 'wormhole-1', name: 'WORMHOLE_ALPHA', type: 'WORMHOLE', val: 6 },
    { id: 'wormhole-2', name: 'WORMHOLE_BETA', type: 'WORMHOLE', val: 5 },

    // Asteroids
    { id: 'belt-1', name: 'ASTEROID_BELT_A', type: 'ASTEROID', val: 4 },
    { id: 'belt-2', name: 'KUIPER_FIELD', type: 'ASTEROID', val: 4 },

    // Moons
    { id: 'moon-1', name: 'LUNA_MINING', type: 'MOON', val: 5 },
    { id: 'moon-2', name: 'PHOBOS_BASE', type: 'MOON', val: 4 },
    { id: 'moon-3', name: 'CALLISTO_III', type: 'MOON', val: 5 }
  ],
  links: [
    // Core connections
    { source: 'core', target: 'star-1', value: 8 },
    { source: 'core', target: 'star-2', value: 7 },
    { source: 'core', target: 'star-3', value: 6 },
    { source: 'core', target: 'star-4', value: 7 },
    { source: 'core', target: 'star-5', value: 5 },

    // Star to planets
    { source: 'star-1', target: 'planet-1', value: 5 },
    { source: 'star-1', target: 'station-1', value: 4 },
    { source: 'star-2', target: 'planet-2', value: 4 },
    { source: 'star-2', target: 'moon-1', value: 3 },
    { source: 'star-3', target: 'planet-3', value: 4 },
    { source: 'star-4', target: 'planet-4', value: 3 },
    { source: 'star-4', target: 'moon-2', value: 2 },
    { source: 'star-5', target: 'moon-3', value: 3 },

    // Stations
    { source: 'station-1', target: 'ship-1', value: 3 },
    { source: 'station-1', target: 'ship-2', value: 3 },
    { source: 'station-2', target: 'ship-3', value: 2 },
    { source: 'station-2', target: 'ship-4', value: 2 },
    { source: 'station-3', target: 'ship-2', value: 2 },

    // Wormholes
    { source: 'wormhole-1', target: 'star-1', value: 4 },
    { source: 'wormhole-1', target: 'star-3', value: 4 },
    { source: 'wormhole-2', target: 'star-2', value: 3 },
    { source: 'wormhole-2', target: 'star-5', value: 3 },

    // Asteroid belts
    { source: 'belt-1', target: 'star-1', value: 2 },
    { source: 'belt-1', target: 'planet-1', value: 2 },
    { source: 'belt-2', target: 'star-4', value: 2 },
    { source: 'belt-2', target: 'station-2', value: 2 },

    // Cross connections
    { source: 'star-1', target: 'star-2', value: 3 },
    { source: 'star-2', target: 'star-3', value: 3 },
    { source: 'star-3', target: 'star-4', value: 2 },
    { source: 'star-4', target: 'star-5', value: 2 },
    { source: 'station-1', target: 'station-2', value: 3 },
    { source: 'station-2', target: 'station-3', value: 2 },

    // Moon connections
    { source: 'planet-1', target: 'moon-1', value: 3 },
    { source: 'planet-2', target: 'moon-2', value: 2 },

    // Wormhole to core
    { source: 'wormhole-1', target: 'core', value: 2 },
    { source: 'wormhole-2', target: 'core', value: 2 }
  ]
};

// ═══════════════════════════════════════════════════════════════
// NODE COLORS
// ═══════════════════════════════════════════════════════════════

const nodeColors = {
  CORE: '#00f5ff',
  STAR: '#ffd700',
  PLANET: '#0088ff',
  STATION: '#bf5fff',
  SHIP: '#ff5fa2',
  WORMHOLE: '#ff8800',
  ASTEROID: '#888888',
  MOON: '#aaaaff'
};

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

window.addEventListener('load', () => {
  console.log('🚀 Galaxy Sci-Fi Network initializing...');
  console.log('ForceGraph3D:', typeof ForceGraph3D);
  console.log('Three.js:', typeof THREE);

  // Check if libraries loaded
  if (typeof ForceGraph3D === 'undefined') {
    document.getElementById('loading-screen').innerHTML = `
      <div class="loading-content">
        <div class="loading-text" style="color: #ff4444;">ERROR: ForceGraph3D failed to load</div>
        <p style="color: rgba(255,255,255,0.5); font-size: 12px; margin-top: 20px;">Please check your internet connection</p>
      </div>
    `;
    return;
  }

  setTimeout(() => {
    try {
      initGraph();
      updateStats();
      setupEventListeners();
      startAnimation();
    } catch (err) {
      console.error('Init failed:', err);
      document.getElementById('loading-screen').innerHTML = `
        <div class="loading-content">
          <div class="loading-text" style="color: #ff4444;">ERROR: ${err.message}</div>
          <p style="color: rgba(255,255,255,0.5); font-size: 12px; margin-top: 20px;">Check console for details</p>
        </div>
      `;
      return;
    }

    setTimeout(() => {
      hideLoadingScreen();
    }, 1500);
  }, 500);
});

// ═══════════════════════════════════════════════════════════════
// GRAPH INITIALIZATION
// ═══════════════════════════════════════════════════════════════

function initGraph() {
  const container = document.getElementById('graph-container');

  if (!container) {
    console.error('Graph container not found!');
    return;
  }

  console.log('Creating ForceGraph3D...');
  console.log('Nodes:', networkData.nodes.length);
  console.log('Links:', networkData.links.length);

  // Set explicit dimensions
  container.style.width = '100vw';
  container.style.height = '100vh';

  // Create ForceGraph3D
  state.graph = ForceGraph3D()
    (container)
    .graphData(networkData)
    .backgroundColor('#030306')
    .nodeId('id')
    .nodeLabel(d => `<div style="background:#0a0a12;color:#00f5ff;font-family:monospace;padding:5px 10px;border-radius:4px;border:1px solid #00f5ff;">${d.name}</div>`)
    .nodeColor(node => nodeColors[node.type] || '#00f5ff')
    .nodeVal(d => d.val * 2)
    .nodeOpacity(1)
    .nodeRelSize(8)
    .linkColor(() => 'rgba(0, 245, 255, 0.4)')
    .linkWidth(2)
    .linkDirectionalParticles(3)
    .linkDirectionalParticleWidth(2)
    .linkDirectionalParticleSpeed(0.008)
    .linkDirectionalParticleColor(() => '#00f5ff')
    .linkCurvature(0.2)
    .d3VelocityDecay(0.4)
    .warmupTicks(200)
    .cooldownTicks(200)
    .onNodeClick(onNodeClick)
    .onNodeHover(onNodeHover)
    .nodeThreeObject(node => createNodeMesh(node))
    .nodeThreeObjectExtend(false);

  console.log('Graph object created:', !!state.graph);

  // Set initial camera position
  setTimeout(() => {
    state.graph.cameraPosition(
      { x: 50, y: 50, z: 150 },
      { x: 0, y: 0, z: 0 },
      2000
    );
    console.log('Camera position set');
  }, 600);

  // Configure forces
  state.graph.d3Force('charge').strength(-300);
  state.graph.d3Force('link').distance(80);
  state.graph.d3Force('center').strength(0.1);

  console.log('✅ Graph initialized successfully');
}

// ═══════════════════════════════════════════════════════════════
// NODE MESH CREATION (Three.js)
// ═══════════════════════════════════════════════════════════════

function createNodeMesh(node) {
  if (typeof THREE === 'undefined') return null;

  const group = new THREE.Group();
  const color = new THREE.Color(nodeColors[node.type] || '#00f5ff');
  const size = node.val || 5;

  // Main sphere
  const geometry = new THREE.SphereGeometry(size, 24, 24);
  const material = new THREE.MeshPhongMaterial({
    color: color,
    transparent: true,
    opacity: 0.95,
    shininess: 100,
    emissive: color,
    emissiveIntensity: 0.4
  });
  const sphere = new THREE.Mesh(geometry, material);
  group.add(sphere);

  // Glow sphere
  const glowGeometry = new THREE.SphereGeometry(size * 2, 24, 24);
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.2,
    side: THREE.BackSide
  });
  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  group.add(glow);

  // Ring for important nodes
  if (node.type === 'CORE' || node.type === 'STAR' || node.type === 'STATION') {
    const ringGeometry = new THREE.TorusGeometry(size * 2.5, 0.4, 8, 32);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.5
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
  }

  // Store animation data
  group.userData = {
    node: node,
    color: color,
    glow: glow,
    pulsePhase: Math.random() * Math.PI * 2
  };

  return group;
}

// ═══════════════════════════════════════════════════════════════
// EVENT HANDLERS
// ═══════════════════════════════════════════════════════════════

function onNodeClick(node, event) {
  state.selectedNode = node;
  showNodeInfo(node);
}

function onNodeHover(node, prevNode) {
  document.body.style.cursor = node ? 'pointer' : 'default';

  if (node) {
    showNodeInfo(node);
  }
}

function showNodeInfo(node) {
  const panel = document.getElementById('node-panel');
  panel.classList.add('visible');

  document.getElementById('node-name').textContent = node.name;
  document.getElementById('node-type').textContent = node.type;
  document.getElementById('node-status').textContent = 'ONLINE';
  document.getElementById('node-energy').textContent = Math.floor(Math.random() * 40 + 60) + '%';
  document.getElementById('node-connections').textContent = node.val;
  document.getElementById('node-load').textContent = Math.floor(Math.random() * 30 + 10) + '%';
  document.getElementById('node-transfer').textContent = Math.floor(Math.random() * 500 + 100) + ' MB/s';
}

// ═══════════════════════════════════════════════════════════════
// UPDATE FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function updateStats() {
  document.getElementById('node-count').textContent = networkData.nodes.length;
  document.getElementById('connection-count').textContent = networkData.links.length;
  document.getElementById('throughput').textContent = Math.floor(Math.random() * 500 + 500) + ' TB/s';
  document.getElementById('latency').textContent = Math.floor(Math.random() * 20 + 5) + 'ms';
  document.getElementById('health').textContent = Math.floor(Math.random() * 5 + 95) + '%';

  // Update uptime
  const uptime = Date.now() - state.startTime;
  const seconds = Math.floor(uptime / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  document.getElementById('uptime').textContent = hours + 'h ' + (minutes % 60) + 'm';

  // Update stardate
  const now = new Date();
  const stardate = (now.getFullYear() + (now.getMonth() + 1) / 12 + now.getDate() / 365).toFixed(3);
  document.getElementById('stardate').textContent = 'STARDATE: ' + stardate;

  // Update coordinates
  if (state.graph) {
    const pos = state.graph.cameraPosition();
    document.getElementById('coordinates').innerHTML =
      '<span>X: ' + (pos.x || 0).toFixed(1) + '</span>' +
      '<span>Y: ' + (pos.y || 0).toFixed(1) + '</span>' +
      '<span>Z: ' + (pos.z || 0).toFixed(1) + '</span>';
  }
}

function hideLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  screen.classList.add('hidden');
  setTimeout(() => {
    screen.style.display = 'none';
  }, 800);
}

// ═══════════════════════════════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════════════════════════════

function setupEventListeners() {
  // Node close button
  document.getElementById('node-close').addEventListener('click', () => {
    document.getElementById('node-panel').classList.remove('visible');
    state.selectedNode = null;
  });

  // Control buttons
  document.getElementById('btn-rotate').addEventListener('click', function() {
    state.autoRotate = !state.autoRotate;
    this.classList.toggle('active');
  });

  document.getElementById('btn-zoom-in').addEventListener('click', () => {
    if (state.graph) {
      state.graph.zoomToFit(500);
    }
  });

  document.getElementById('btn-zoom-out').addEventListener('click', () => {
    if (state.graph) {
      const pos = state.graph.cameraPosition();
      state.graph.cameraPosition(
        { x: pos.x * 1.5, y: pos.y * 1.5, z: pos.z * 1.5 },
        { x: 0, y: 0, z: 0 },
        500
      );
    }
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (state.graph) {
      state.graph.cameraPosition(
        { x: 0, y: 0, z: 200 },
        { x: 0, y: 0, z: 0 },
        1500
      );
    }
  });

  document.getElementById('btn-particles').addEventListener('click', function() {
    state.showParticles = !state.showParticles;
    state.graph.linkDirectionalParticles(state.showParticles ? 2 : 0);
    this.classList.toggle('active');
  });

  document.getElementById('btn-glow').addEventListener('click', function() {
    state.showGlow = !state.showGlow;
    this.classList.toggle('active');
  });

  document.getElementById('btn-labels').addEventListener('click', function() {
    state.showLabels = !state.showLabels;
    state.graph.nodeLabel(state.showLabels ? 'name' : '');
    this.classList.toggle('active');
  });

  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    alert('Export feature coming soon!');
  });
}

// ═══════════════════════════════════════════════════════════════
// ANIMATION LOOP
// ═══════════════════════════════════════════════════════════════

function startAnimation() {
  // Auto rotate camera
  let angle = 0;
  setInterval(() => {
    if (state.autoRotate && state.graph) {
      angle += 0.001;
      const radius = 200;
      const x = radius * Math.sin(angle);
      const z = radius * Math.cos(angle);
      state.graph.cameraPosition({ x, y: 50, z }, { x: 0, y: 0, z: 0 }, 3000);
    }
  }, 50);

  // Update stats every 2 seconds
  setInterval(updateStats, 2000);
}

// ═══════════════════════════════════════════════════════════════
// WINDOW RESIZE
// ═══════════════════════════════════════════════════════════════

window.addEventListener('resize', () => {
  if (state.graph) {
    state.graph.width(window.innerWidth);
    state.graph.height(window.innerHeight);
  }
});