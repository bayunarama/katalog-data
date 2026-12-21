# Performance — Scaling Networks Beyond 500 Nodes

Reference for high-density graphs. Load only when target node count ≥500 or user complains about FPS.

## TOC
- [Decision matrix](#decision-matrix)
- [Tier 1 — Balanced (500–5000)](#tier-1--balanced-5005000)
- [Tier 2 — Heavy (5000–10000)](#tier-2--heavy-500010000)
- [Tier 3 — Massive (10000+)](#tier-3--massive-10000)
- [Clustering strategy](#clustering-strategy)
- [Instanced meshes](#instanced-meshes)
- [FPS monitor](#fps-monitor)

---

## Decision matrix

| Node count | Particles | Bloom | Mesh | Forces |
|---|---|---|---|---|
| ≤500 | full (3/edge) | 1.6–1.8 | custom group (3 layers) | full |
| 500–5000 | reduced (1/edge, only on high-value links) | 1.4 | simple sphere + glow | full |
| 5000–10000 | OFF by default, on-demand for hover | 1.2 | InstancedMesh | reduced charge, cooldown=0 |
| >10000 | OFF | 0 or selective | InstancedMesh + clustering | static layout (ELK pre-baked, no live forces) |

## Tier 1 — Balanced (500–5000)

```js
graph
  .linkDirectionalParticles(l => l.value > 5 ? 1 : 0)   // only on important edges
  .nodeRelSize(4)
  .warmupTicks(60)
  .cooldownTicks(80);
```

Bloom: `strength: 1.4, radius: 0.5, threshold: 0.3`

Drop the outer-glow sphere; keep the emissive core only.

## Tier 2 — Heavy (5000–10000)

Use **InstancedMesh** for all nodes of the same type. Disable particles globally; reactivate on hover for the focused subgraph only.

```js
graph
  .nodeThreeObject(() => null)        // disable per-node groups
  .nodeOpacity(0)                     // hide ForceGraph's default
  .linkDirectionalParticles(0)
  .linkWidth(0.4)
  .linkOpacity(0.3)
  .cooldownTicks(0);

addInstancedNodes(graph.scene(), network.nodes);
```

Bloom: `strength: 1.2, radius: 0.4, threshold: 0.5`

## Tier 3 — Massive (10000+)

- Pre-compute layout with ELK and **pin everything** (`fx/fy/fz`). No live force simulation.
- Cluster nodes by type or community; render clusters as single objects until zoomed in.
- Frustum-cull aggressively; many nodes will be off-screen.
- Disable bloom entirely or apply only to a "highlight" overlay scene.
- Replace particles with a single animated texture on important edges.

## Clustering strategy

Group nodes by `type` or by community detection result. Until camera zoom > threshold, render each cluster as one large sphere with a count badge. Expand into individual nodes on zoom-in.

```js
const CLUSTER_ZOOM_THRESHOLD = 0.4;   // camera distance / scene radius

function maybeExpand() {
  const ratio = cam.position.length() / sceneRadius;
  const expanded = ratio < CLUSTER_ZOOM_THRESHOLD;
  if (expanded !== state.expanded) {
    state.expanded = expanded;
    graph.graphData(expanded ? fullData : clusteredData);
  }
}
graph.controls().addEventListener('change', maybeExpand);
```

## Instanced meshes

```js
function addInstancedNodes(scene, nodes) {
  const geo = new THREE.SphereGeometry(2, 12, 12);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const mesh = new THREE.InstancedMesh(geo, mat, nodes.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  nodes.forEach((n, i) => {
    dummy.position.set(n.x ?? 0, n.y ?? 0, n.z ?? 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    color.set(nodeColors[n.type] || '#ffffff');
    mesh.setColorAt(i, color);
  });

  mesh.instanceMatrix.needsUpdate = true;
  mesh.instanceColor.needsUpdate = true;
  scene.add(mesh);
  return mesh;
}
```

On each tick, update positions from force simulation (or skip if layout is static):

```js
graph.onEngineTick(() => {
  network.nodes.forEach((n, i) => {
    dummy.position.set(n.x, n.y, n.z);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
});
```

## FPS monitor

Drop in during development to verify the chosen tier:

```js
const stats = document.createElement('div');
stats.style.cssText = 'position:fixed;top:10px;left:10px;font:11px monospace;color:var(--muted-foreground);z-index:9999';
document.body.appendChild(stats);

let frames = 0, last = performance.now();
function fpsLoop(t) {
  frames++;
  if (t - last >= 1000) {
    stats.textContent = `FPS: ${frames}  Nodes: ${network.nodes.length}  Edges: ${network.edges.length}`;
    frames = 0; last = t;
  }
  requestAnimationFrame(fpsLoop);
}
requestAnimationFrame(fpsLoop);
```

Target: **≥45 FPS** during idle, **≥30 FPS** during interaction. If below, escalate to the next tier.
