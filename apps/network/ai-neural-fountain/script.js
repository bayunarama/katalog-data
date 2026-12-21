/* ═══════════════════════════════════════════════════════════════
   AI NEURAL FOUNTAIN — radial data burst
   ForceGraph3D with pinned positions (fountain math) + HTML labels.
   ═══════════════════════════════════════════════════════════════ */

const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

// DOM probe — resolve color-mix() expressions
const _probe = document.createElement('div');
_probe.style.cssText = 'position:absolute;top:-9999px;width:1px;height:1px;visibility:hidden;pointer-events:none';
if (document.body) document.body.appendChild(_probe);
function resolveCss(expr) {
  if (!expr) return null;
  _probe.style.backgroundColor = '';
  _probe.style.backgroundColor = expr;
  const r = getComputedStyle(_probe).backgroundColor;
  return (r && r !== 'rgba(0, 0, 0, 0)' && r !== '') ? r : null;
}
function tokenColor(name, fallback = '#8b5cf6') {
  return resolveCss(`var(${name})`) || fallback;
}

// ─── PARAMETERS ───────────────────────────────────────────────
const PARAMS = {
  nodeCount: 620,
  spawnOrigin: { x: 0, y: -180, z: 0 },     // bottom-center fountain mouth
  fountainHeight: 260,
  fountainSpread: 320,                       // max radial spread at top
  kNearest: 5,                               // edges per node to nearest neighbors
  longRangeCount: 480,                       // additional mid-distance ambient edges
  spineCount: 80,                            // direct spine edges from spawn
  labeledNodeCount: 28,                      // tagged HTML labels
};

// ─── STATE ────────────────────────────────────────────────────
const state = {
  graph: null, camera: null, controls: null, scene: null, renderer: null,
  nodes: [],
  edges: [],
  labeledNodes: [],
  labelEls: [],
};

// ═══════════════════════════════════════════════════════════════
// BOOT
// ═══════════════════════════════════════════════════════════════
window.addEventListener('load', () => {
  const loader = document.getElementById('loading');
  try {
    if (typeof ForceGraph3D === 'undefined') throw new Error('ForceGraph3D missing');
    if (typeof THREE === 'undefined') throw new Error('THREE.js missing');

    generateFountain();
    generateEdges();
    pickLabeledNodes();
    initGraph();
    createLabelElements();
    cinematicIntro();
    startLabelLoop();
    startAutoOrbit();
    startBreathing();

    setTimeout(() => loader.classList.add('hidden'), 1200);
  } catch (err) {
    console.error('[neural-fountain] init failed:', err);
    loader.innerHTML = `<div class="load-title" style="color: var(--destructive)">INIT FAILED — ${err.message}</div>`;
  }
});

// ═══════════════════════════════════════════════════════════════
// FOUNTAIN GENERATOR
// ═══════════════════════════════════════════════════════════════
function generateFountain() {
  const N = PARAMS.nodeCount;
  const { x: ox, y: oy, z: oz } = PARAMS.spawnOrigin;
  const H = PARAMS.fountainHeight;
  const R_max = PARAMS.fountainSpread;

  for (let i = 0; i < N; i++) {
    // parameter t along fountain trajectory (0 = spawn, 1 = top of spread)
    // bias t distribution toward the upper half for visual density at top
    const t = Math.pow(Math.random(), 0.55);

    // radial spread grows along trajectory (paraboloid envelope)
    // a small jitter at the bottom keeps the spine visible
    const baseRadius = R_max * Math.pow(t, 1.4);
    const jitter = 6 + t * 30;
    const radius = baseRadius + (Math.random() - 0.5) * jitter * 2;

    // angle around the y-axis with slight bias toward upper hemisphere
    const angle = Math.random() * Math.PI * 2;
    // tilt: higher t allows more outward inclination
    const tilt = (Math.random() - 0.5) * 0.4 + (1 - t) * 0.1;

    const r = Math.max(0, radius);
    const x = ox + r * Math.cos(angle);
    const z = oz + r * Math.sin(angle);
    const y = oy + H * t + (Math.random() - 0.5) * (12 + t * 18);

    // particle size — smaller near spine, slightly bigger at outer reaches
    const size = 0.6 + Math.random() * (t < 0.3 ? 0.6 : 1.4);

    // color hue along height: purple at bottom → blue mid → cyan top
    let colorVar;
    const tier = Math.random();
    if (t < 0.18) {
      colorVar = '--hue-purple';
    } else if (t < 0.45) {
      colorVar = tier < 0.7 ? '--hue-purple' : '--hue-blue';
    } else if (t < 0.75) {
      colorVar = tier < 0.55 ? '--hue-blue' : (tier < 0.85 ? '--hue-cyan' : '--hue-purple');
    } else {
      colorVar = tier < 0.55 ? '--hue-blue' : (tier < 0.9 ? '--hue-cyan' : '--hue-soft');
    }

    state.nodes.push({
      id: 'n' + i,
      x, y, z,
      fx: x, fy: y, fz: z,       // pinned each frame to anchor + breathing offset
      anchorX: x, anchorY: y, anchorZ: z,
      phase: Math.random() * Math.PI * 2,
      speed: 0.25 + Math.random() * 0.35,    // per-node tempo for organic feel
      t,                         // fountain parameter
      size,
      colorVar,
    });
  }
}

// ═══════════════════════════════════════════════════════════════
// EDGE GENERATOR — k-NN + fountain spine
// ═══════════════════════════════════════════════════════════════
function generateEdges() {
  const k = PARAMS.kNearest;
  const n = state.nodes;
  const linkSet = new Set();
  const linkKey = (a, b) => a < b ? `${a}|${b}` : `${b}|${a}`;

  // k-nearest neighbors per node
  for (let i = 0; i < n.length; i++) {
    const a = n[i];
    const distances = [];
    for (let j = 0; j < n.length; j++) {
      if (i === j) continue;
      const b = n[j];
      const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2;
      distances.push({ idx: j, d });
    }
    distances.sort((p, q) => p.d - q.d);
    // pick k from the nearest pool, but allow some randomness so the mesh
    // doesn't look perfectly regular
    const pool = distances.slice(0, k + 4);
    pool.sort(() => Math.random() - 0.5);
    for (let p = 0; p < k && p < pool.length; p++) {
      const j = pool[p].idx;
      const key = linkKey(i, j);
      if (linkSet.has(key)) continue;
      linkSet.add(key);
      state.edges.push({
        source: a.id,
        target: n[j].id,
        // edges that span low-t to high-t get the spine treatment (brighter)
        spine: false,
        depth: (a.t + n[j].t) / 2,
      });
    }
  }

  // Long-range ambient edges — sparse mid-distance pairs to give the airy
  // "lace" web feel of the reference image, beyond k-NN's local cliques.
  for (let i = 0; i < PARAMS.longRangeCount; i++) {
    const a = Math.floor(Math.random() * n.length);
    let b = Math.floor(Math.random() * n.length);
    if (a === b) b = (b + 1) % n.length;
    const key = linkKey(a, b);
    if (linkSet.has(key)) continue;
    // bias toward mid-distance pairs (avoid both extreme close and extreme far)
    const d2 = (n[a].x - n[b].x) ** 2 + (n[a].y - n[b].y) ** 2 + (n[a].z - n[b].z) ** 2;
    if (d2 < 400 || d2 > 50000) continue;
    linkSet.add(key);
    state.edges.push({
      source: n[a].id, target: n[b].id, spine: false, ambient: true,
      depth: (n[a].t + n[b].t) / 2,
    });
  }

  // Fountain spine — radiating waterfall trails from low-t nodes upward.
  const lowT = n.filter(x => x.t < 0.08).map(x => x.id);
  const midT = n.filter(x => x.t > 0.25 && x.t < 0.6);
  for (let i = 0; i < PARAMS.spineCount && lowT.length && midT.length; i++) {
    const a = lowT[Math.floor(Math.random() * lowT.length)];
    const b = midT[Math.floor(Math.random() * midT.length)].id;
    const key = linkKey(a, b);
    if (linkSet.has(key)) continue;
    linkSet.add(key);
    state.edges.push({ source: a, target: b, spine: true, depth: 0.15 });
  }
}

// ═══════════════════════════════════════════════════════════════
// LABELED NODES
// ═══════════════════════════════════════════════════════════════
function pickLabeledNodes() {
  // bias selection toward upper half + outer ring for visibility
  const candidates = state.nodes
    .filter(n => n.t > 0.25)
    .sort(() => Math.random() - 0.5)
    .slice(0, PARAMS.labeledNodeCount * 3);

  // ensure spatial spread — greedy farthest-point sampling
  const picked = [];
  while (picked.length < PARAMS.labeledNodeCount && candidates.length) {
    if (picked.length === 0) {
      picked.push(candidates.shift());
      continue;
    }
    // pick candidate with max min-distance to picked set
    let bestIdx = 0; let bestMin = -Infinity;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      let minD = Infinity;
      for (const p of picked) {
        const d = (c.x - p.x) ** 2 + (c.y - p.y) ** 2 + (c.z - p.z) ** 2;
        if (d < minD) minD = d;
      }
      if (minD > bestMin) { bestMin = minD; bestIdx = i; }
    }
    picked.push(candidates.splice(bestIdx, 1)[0]);
  }

  picked.forEach(p => {
    // alternate between percentage and binary labels
    const isPct = Math.random() < 0.55;
    p.labelType = isPct ? 'pct' : 'bin';
    p.labelText = isPct
      ? (15 + Math.random() * 75).toFixed(2) + '%'
      : (() => {
          const len = 4 + Math.floor(Math.random() * 3);
          let s = '';
          for (let i = 0; i < len; i++) s += Math.random() < 0.5 ? '0' : '1';
          return s;
        })();
  });

  state.labeledNodes = picked;
}

// ═══════════════════════════════════════════════════════════════
// GRAPH INIT
// ═══════════════════════════════════════════════════════════════
function initGraph() {
  const container = document.getElementById('graph-container');

  state.graph = ForceGraph3D({ controlType: 'orbit' })
    (container)
    .graphData({ nodes: state.nodes, links: state.edges })
    .backgroundColor('rgba(0,0,0,0)')
    .showNavInfo(false)
    .nodeId('id')
    .nodeVal(d => d.size)
    .nodeRelSize(2.6)
    .nodeOpacity(0.95)
    .nodeColor(d => tokenColor(d.colorVar, '#a78bfa'))
    .nodeResolution(6)            // low-poly spheres — many nodes, perf matters
    .linkColor(l => {
      // spine edges: saturated purple (fountain trails at base)
      if (l.spine) return tokenColor('--hue-purple', '#a78bfa');
      // body edges fade by depth: low = purple, mid = blue, top = cyan
      const d = l.depth ?? 0.5;
      if (d < 0.35) return tokenColor('--hue-purple', '#a78bfa');
      if (d < 0.65) return tokenColor('--hue-blue', '#3b82f6');
      return tokenColor('--hue-cyan', '#22d3ee');
    })
    .linkOpacity(l => {
      if (l.spine)   return 0.65;
      if (l.ambient) return 0.18 + (l.depth ?? 0.5) * 0.12;   // very subtle web threads
      return 0.30 + (l.depth ?? 0.5) * 0.28;
    })
    .linkWidth(l => l.spine ? 0.6 : (l.ambient ? 0.08 : 0.18))   // thin throughout
    .linkCurvature(0)
    .linkDirectionalParticles(l => l.spine ? 2 : 0)
    .linkDirectionalParticleSpeed(0.006)
    .linkDirectionalParticleWidth(1.2)
    .linkDirectionalParticleColor(() => tokenColor('--hue-cyan', '#22d3ee'))
    .onNodeClick(onNodeClick)
    .onBackgroundClick(onBackgroundClick)
    .warmupTicks(0)
    .cooldownTicks(Infinity)        // keep engine alive so fx/fy/fz updates propagate
    .cooldownTime(Infinity)
    .d3AlphaDecay(0)                // alpha never decays — simulation runs forever
    .d3VelocityDecay(1);            // no inertia — positions snap to fx/fy/fz each tick

  state.scene    = state.graph.scene();
  state.camera   = state.graph.camera();
  state.controls = state.graph.controls();
  state.renderer = state.graph.renderer();

  // Subtle ambient + accent lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.55);
  state.scene.add(ambient);
  const top = new THREE.PointLight(new THREE.Color(tokenColor('--hue-cyan', '#22d3ee')), 0.8, 1000);
  top.position.set(0, 250, 100);
  state.scene.add(top);
  const bottom = new THREE.PointLight(new THREE.Color(tokenColor('--hue-purple', '#a78bfa')), 1.4, 800);
  bottom.position.set(0, -200, 0);
  state.scene.add(bottom);

  // Disable forces — positions are pinned via fx/fy/fz
  state.graph.d3Force('charge', null);
  state.graph.d3Force('center', null);
  state.graph.d3Force('link', null);

  // Camera control bounds
  state.controls.enablePan = false;
  state.controls.autoRotate = true;
  state.controls.autoRotateSpeed = 0.4;
  state.controls.minDistance = 200;
  state.controls.maxDistance = 1200;
  state.controls.target.set(0, 30, 0);

  window.addEventListener('resize', () => {
    state.graph.width(window.innerWidth).height(window.innerHeight);
  });
}

// ═══════════════════════════════════════════════════════════════
// HTML LABELS (billboarded, projected each frame)
// ═══════════════════════════════════════════════════════════════
function createLabelElements() {
  const layer = document.getElementById('label-layer');
  state.labelEls = state.labeledNodes.map(node => {
    const el = document.createElement('div');
    el.className = 'data-label ' + node.labelType;
    el.textContent = node.labelText;
    layer.appendChild(el);
    return { el, node };
  });
}

function startLabelLoop() {
  const halfW = () => window.innerWidth / 2;
  const halfH = () => window.innerHeight / 2;
  const v = new THREE.Vector3();

  function tick() {
    for (const { el, node } of state.labelEls) {
      v.set(node.x, node.y, node.z);
      v.project(state.camera);
      // outside frustum?
      if (v.z > 1 || v.z < -1) {
        el.classList.remove('visible');
        continue;
      }
      const sx = halfW() + v.x * halfW();
      const sy = halfH() - v.y * halfH();
      el.style.transform = `translate3d(${sx.toFixed(0)}px, ${sy.toFixed(0)}px, 0) translate(-50%, -50%)`;
      el.classList.add('visible');
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ═══════════════════════════════════════════════════════════════
// CINEMATIC INTRO — dolly in from far, settle at hero shot
// ═══════════════════════════════════════════════════════════════
function cinematicIntro() {
  state.camera.position.set(0, 0, 1500);
  gsap.to(state.camera.position, {
    x: 0, y: 80, z: 520,
    duration: 4.0,
    ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });
  gsap.to(state.controls.target, {
    x: 0, y: 30, z: 0,
    duration: 4.0,
    ease: 'power3.inOut',
  });
}

// ═══════════════════════════════════════════════════════════════
// AUTO ORBIT — pause on user interaction
// ═══════════════════════════════════════════════════════════════
function startAutoOrbit() {
  state.controls.addEventListener('start', () => {
    state.controls.autoRotate = false;
  });
}

// ═══════════════════════════════════════════════════════════════
// CLICK → ZOOM (GSAP) — fly toward the clicked node
// ═══════════════════════════════════════════════════════════════
const HERO_CAMERA = { x: 0, y: 80, z: 520 };
const HERO_TARGET = { x: 0, y: 30, z: 0  };

function onNodeClick(node) {
  if (!node) return;
  state.controls.autoRotate = false;

  // Use anchor (stable) instead of x/y/z (breathing) so the camera doesn't
  // chase a wobbling target during the tween.
  const anchor = new THREE.Vector3(node.anchorX, node.anchorY, node.anchorZ);

  // Keep the current camera direction, just shorten the distance to anchor.
  const dir = state.camera.position.clone()
    .sub(state.controls.target)
    .normalize();
  const distance = 55 + node.size * 6;
  const camTarget = anchor.clone().add(dir.multiplyScalar(distance));

  // kill any in-flight tweens before starting a new one
  gsap.killTweensOf(state.camera.position);
  gsap.killTweensOf(state.controls.target);

  gsap.to(state.camera.position, {
    x: camTarget.x, y: camTarget.y, z: camTarget.z,
    duration: 1.4, ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });
  gsap.to(state.controls.target, {
    x: anchor.x, y: anchor.y, z: anchor.z,
    duration: 1.4, ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });
}

function onBackgroundClick() {
  // Reset to the hero shot
  state.controls.autoRotate = true;
  gsap.killTweensOf(state.camera.position);
  gsap.killTweensOf(state.controls.target);
  gsap.to(state.camera.position, {
    ...HERO_CAMERA, duration: 1.6, ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });
  gsap.to(state.controls.target, {
    ...HERO_TARGET, duration: 1.6, ease: 'power3.inOut',
    onUpdate: () => state.controls.update(),
  });
}

// ═══════════════════════════════════════════════════════════════
// BREATHING MOTION — each node oscillates around its anchor
// ═══════════════════════════════════════════════════════════════
function startBreathing() {
  const t0 = performance.now();
  function tick(now) {
    const t = (now - t0) * 0.001;
    for (const n of state.nodes) {
      // amplitude grows with fountain height — outer nodes drift more,
      // spine nodes barely move (keeps the bright base focused).
      const amp = 0.8 + n.t * 3.2;
      const tt = t * n.speed;
      n.fx = n.anchorX + Math.sin(tt + n.phase)        * amp;
      n.fy = n.anchorY + Math.sin(tt * 0.82 + n.phase * 1.3) * amp * 0.7;
      n.fz = n.anchorZ + Math.cos(tt * 0.9  + n.phase * 0.7) * amp;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
