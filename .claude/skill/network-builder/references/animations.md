# Animations — GSAP, Framer Motion, ELK.js

Reference for animation systems and layout generation. Load when wiring up camera moves, HUD transitions, or non-force layouts.

## TOC
- [GSAP — camera direction](#gsap--camera-direction)
- [GSAP — node focus + intro](#gsap--node-focus--intro)
- [GSAP — pulse / shimmer effects](#gsap--pulse--shimmer-effects)
- [Framer Motion — HUD panels](#framer-motion--hud-panels)
- [Framer Motion — number counters](#framer-motion--number-counters)
- [ELK.js — layout precomputation](#elkjs--layout-precomputation)
- [Loading screen — reliable hide](#loading-screen--reliable-hide)

---

## GSAP — camera direction

GSAP owns the camera. **Do not** call `cameraPosition` directly in a loop — it conflicts with GSAP tweens.

```js
const cam = graph.camera();
const controls = graph.controls();

// Cinematic intro: pull back from inside the network
function cinematicIntro() {
  cam.position.set(0, 0, 20);
  gsap.to(cam.position, {
    x: 0, y: 50, z: 200,
    duration: 3.5,
    ease: 'power3.inOut',
    onUpdate: () => controls.update()
  });
}

// Idle drift: slow orbit when no interaction
let idleTween;
function startIdleDrift() {
  const radius = 200;
  idleTween = gsap.to({ angle: 0 }, {
    angle: Math.PI * 2,
    duration: 60,
    repeat: -1,
    ease: 'none',
    onUpdate: function () {
      const a = this.targets()[0].angle;
      cam.position.set(Math.sin(a) * radius, 50, Math.cos(a) * radius);
      cam.lookAt(0, 0, 0);
      controls.update();
    }
  });
}
function stopIdleDrift() { idleTween?.kill(); }
```

## GSAP — node focus + intro

```js
function focusNode(node) {
  const distance = 80;
  const dir = new THREE.Vector3(node.x, node.y, node.z).normalize();
  const target = dir.multiplyScalar(distance + 100);

  gsap.to(cam.position, {
    x: target.x, y: target.y, z: target.z,
    duration: 1.2, ease: 'power2.inOut',
    onUpdate: () => controls.update()
  });
  gsap.to(controls.target, {
    x: node.x, y: node.y, z: node.z,
    duration: 1.2, ease: 'power2.inOut',
    onUpdate: () => controls.update()
  });
}
```

## GSAP — pulse / shimmer effects

```js
// Pulse a node's outer glow on hover
function pulseNode(mesh) {
  const glow = mesh.children[1];     // outer glow sphere
  gsap.fromTo(glow.material, { opacity: 0.18 }, {
    opacity: 0.5, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut'
  });
}

// Edge shimmer — quick particle burst on a specific link
function shimmerEdge(link) {
  graph.linkDirectionalParticles(l => l === link ? 12 : network.particles.perEdge);
  gsap.delayedCall(0.8, () => {
    graph.linkDirectionalParticles(network.particles.perEdge);
  });
}
```

## Framer Motion — HUD panels

Framer Motion UMD exposes `window.Motion` (or `window.motion` depending on version). For vanilla HTML, the simplest approach is to use `motion.animate()` imperatively:

```js
const { animate, stagger } = window.Motion;

// Slide-in right panel
function openNodePanel() {
  const panel = document.getElementById('node-panel');
  panel.style.display = 'block';
  animate(panel,
    { x: [40, 0], opacity: [0, 1] },
    { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  );
}

function closeNodePanel() {
  const panel = document.getElementById('node-panel');
  animate(panel,
    { x: [0, 40], opacity: [1, 0] },
    { duration: 0.25, ease: 'easeIn' }
  ).finished.then(() => panel.style.display = 'none');
}

// Staggered stat reveal
animate('.stat-block',
  { opacity: [0, 1], y: [12, 0] },
  { delay: stagger(0.06), duration: 0.4, ease: 'easeOut' }
);
```

For **React projects** (R3F mode), import from `framer-motion` and use `<motion.div>` JSX directly.

## Framer Motion — number counters

```js
const { animate } = window.Motion;

function animateCounter(el, from, to, suffix = '') {
  animate(from, to, {
    duration: 1.2, ease: 'easeOut',
    onUpdate: v => el.textContent = Math.round(v) + suffix
  });
}

animateCounter(document.getElementById('node-count'),    0, network.nodes.length);
animateCounter(document.getElementById('connection-count'), 0, network.edges.length);
animateCounter(document.getElementById('throughput'),    0, 847, ' TB/s');
```

## ELK.js — layout precomputation

Use ELK when the user needs **hierarchical**, **tree**, or **layered** layouts (not pure force). ELK runs once at startup; results pin node positions.

```js
const elk = new ELK();

async function applyELKLayout(layoutEngine) {
  // layoutEngine: 'layered' | 'mrtree' | 'force' | 'radial' | 'stress'
  const elkGraph = {
    id: 'root',
    layoutOptions: {
      'elk.algorithm': layoutEngine,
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

  // Apply to ForceGraph (pin via fx/fy/fz)
  const byId = Object.fromEntries(network.nodes.map(n => [n.id, n]));
  result.children.forEach(c => {
    const node = byId[c.id];
    node.fx = c.x - result.width / 2;
    node.fy = c.y - result.height / 2;
    node.fz = (Math.random() - 0.5) * 40;    // small z jitter for 3D feel
  });

  graph.graphData({ nodes: network.nodes, links: network.edges });
}
```

> ELK gives 2D positions. Add small z-jitter so the scene still feels 3D — pure-flat ELK output looks like a 2D diagram in 3D space.

## Loading screen — reliable hide

Wrap initialization so the loading screen **always** resolves (success → hide, failure → error message). This is the #1 source of "stuck loading" bugs.

```js
window.addEventListener('load', async () => {
  const loader = document.getElementById('loading-screen');
  try {
    if (typeof ForceGraph3D === 'undefined') {
      throw new Error('ForceGraph3D missing — wrong script loaded (use 3d-force-graph, not force-graph)');
    }
    await initGraph();
    setupInteractions();
    cinematicIntro();
    startIdleDrift();
    setTimeout(() => loader.classList.add('hidden'), 800);
  } catch (err) {
    console.error('Init failed:', err);
    loader.innerHTML = `<div class="loading-content">
      <div class="loading-text" style="color: var(--destructive, #ff4444)">ERROR: ${err.message}</div>
      <p style="color: var(--muted-foreground); font-size: 12px; margin-top: 20px">Check console for details</p>
    </div>`;
  }
});
```
