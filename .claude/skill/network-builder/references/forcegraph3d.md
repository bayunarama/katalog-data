# ForceGraph3D — Patterns & Recipes

Reference for building the 3D graph itself. Load when implementing graph initialization, node meshes, or bloom postprocessing.

## TOC
- [Library identity check](#library-identity-check)
- [Boilerplate init](#boilerplate-init)
- [Custom node meshes (holographic)](#custom-node-meshes-holographic)
- [Edge styling + particles](#edge-styling--particles)
- [Bloom postprocessing](#bloom-postprocessing)
- [Scene fog + ambient particles](#scene-fog--ambient-particles)
- [Force tuning](#force-tuning)
- [Hover / highlight cascade](#hover--highlight-cascade)
- [Resize + cleanup](#resize--cleanup)

---

## Library identity check

```js
if (typeof ForceGraph3D === 'undefined') {
  throw new Error('ForceGraph3D missing — did you load 3d-force-graph (not force-graph)?');
}
if (typeof THREE === 'undefined') {
  throw new Error('THREE missing — load three.min.js BEFORE 3d-force-graph.min.js');
}
```

## Boilerplate init

```js
const graph = ForceGraph3D({ controlType: 'orbit' })
  (document.getElementById('graph-container'))
  .graphData({ nodes: network.nodes, links: network.edges })
  .backgroundColor('rgba(0,0,0,0)')      // let CSS body show through
  .showNavInfo(false)
  .nodeId('id')
  .nodeVal(d => d.val ?? 5)
  .nodeColor(d => nodeColors[d.type] || css('--primary'))
  .nodeOpacity(1)
  .nodeRelSize(6)
  .nodeThreeObject(buildNodeMesh)        // see below
  .nodeThreeObjectExtend(false)
  .linkColor(() => css('--border'))
  .linkOpacity(0.6)
  .linkWidth(1.5)
  .linkCurvature(0.15)
  .linkDirectionalParticles(network.particles.perEdge)
  .linkDirectionalParticleWidth(network.particles.size)
  .linkDirectionalParticleSpeed(network.particles.speed)
  .linkDirectionalParticleColor(() => css('--accent'))
  .warmupTicks(150)
  .cooldownTicks(200)
  .onNodeHover(onHover)
  .onNodeClick(onClick);

function css(varName) {
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}
```

## Custom node meshes (holographic)

Three layers per node: **core sphere** (emissive) + **outer glow** (BackSide) + **optional ring** for hub-type nodes.

```js
function buildNodeMesh(node) {
  const color = new THREE.Color(nodeColors[node.type] || css('--primary'));
  const size = node.val ?? 5;
  const group = new THREE.Group();

  // Core
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(size, 24, 24),
    new THREE.MeshPhongMaterial({
      color, emissive: color, emissiveIntensity: 0.6,
      shininess: 120, transparent: true, opacity: 0.95
    })
  ));

  // Outer glow
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(size * 2, 24, 24),
    new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.18, side: THREE.BackSide
    })
  ));

  // Hub ring
  if (node.type === 'CORE' || node.type === 'HUB') {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(size * 2.5, 0.35, 8, 32),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5 })
    );
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
  }

  group.userData = { node, baseColor: color.clone(), pulsePhase: Math.random() * Math.PI * 2 };
  return group;
}
```

Per-frame pulse (called from a `requestAnimationFrame` loop):

```js
function tick(time) {
  graph.scene().traverse(obj => {
    if (!obj.userData?.node) return;
    const p = obj.userData.pulsePhase;
    const s = 1 + 0.05 * Math.sin(time * 0.002 + p);
    obj.scale.setScalar(s);
  });
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
```

## Edge styling + particles

Use `linkDirectionalParticles` for flow. For high-importance edges, override per-link:

```js
.linkDirectionalParticles(link => link.value > 5 ? 5 : 2)
.linkDirectionalParticleSpeed(link => 0.004 + link.value * 0.001)
.linkWidth(link => 0.5 + link.value * 0.2)
```

For "data packet" feel, set particle color from edge `kind`:

```js
.linkDirectionalParticleColor(link => packetColors[link.kind] || css('--accent'))
```

## Bloom postprocessing

ForceGraph exposes its renderer + scene + camera. Attach an `EffectComposer`:

```js
import { EffectComposer } from 'https://unpkg.com/three@0.149.0/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass }     from 'https://unpkg.com/three@0.149.0/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'https://unpkg.com/three@0.149.0/examples/jsm/postprocessing/UnrealBloomPass.js';

const renderer = graph.renderer();
const scene    = graph.scene();
const camera   = graph.camera();

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  network.effects.bloom,   // strength (1.2–1.8)
  0.6,                     // radius
  0.2                      // threshold
));

graph.postProcessingComposer = composer;   // ForceGraph hooks into this
```

> If you prefer non-module CDN: use `<script src="https://unpkg.com/three@0.149.0/examples/js/postprocessing/EffectComposer.js">` etc. (classic `THREE.EffectComposer` globals).

## Scene fog + ambient particles

```js
const scene = graph.scene();
scene.fog = new THREE.FogExp2(0x000000, network.effects.fog);

// Ambient star dust
const starGeo = new THREE.BufferGeometry();
const stars = new Float32Array(2000 * 3);
for (let i = 0; i < stars.length; i++) stars[i] = (Math.random() - 0.5) * 2000;
starGeo.setAttribute('position', new THREE.BufferAttribute(stars, 3));
scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
  color: css('--muted'), size: 0.8, transparent: true, opacity: 0.6
})));
```

## Force tuning

```js
graph.d3Force('charge').strength(-300);     // repulsion
graph.d3Force('link').distance(80);         // ideal edge length
graph.d3Force('center').strength(0.05);     // weak center pull
graph.d3VelocityDecay(0.4);
```

For ELK precomputed layouts, **disable forces** by pinning nodes:

```js
elkLayout.children.forEach(child => {
  const node = nodesById[child.id];
  node.fx = child.x; node.fy = child.y; node.fz = child.z ?? 0;
});
```

## Hover / highlight cascade

```js
const highlightNodes = new Set();
const highlightLinks = new Set();

function onHover(node) {
  highlightNodes.clear();
  highlightLinks.clear();
  if (node) {
    highlightNodes.add(node);
    graph.graphData().links.forEach(l => {
      if (l.source === node || l.target === node) {
        highlightLinks.add(l);
        highlightNodes.add(l.source === node ? l.target : l.source);
      }
    });
  }
  graph
    .nodeColor(n => highlightNodes.size === 0 || highlightNodes.has(n)
      ? (nodeColors[n.type] || css('--primary'))
      : css('--muted'))
    .linkWidth(l => highlightLinks.has(l) ? 3 : 1.2)
    .linkDirectionalParticles(l => highlightLinks.has(l) ? 6 : network.particles.perEdge);
}
```

## Resize + cleanup

```js
window.addEventListener('resize', () => {
  graph.width(window.innerWidth).height(window.innerHeight);
  composer?.setSize(window.innerWidth, window.innerHeight);
});
```

For SPAs that unmount: call `graph._destructor()` to release WebGL context.
