/* ============================================================
   ANA — Cluster Network (3D)
   Engine : ForceGraph3D (nodes/links/particles) — render minimal
   Motion : GSAP (camera framing) + CSS/HUD
   Semua warna dibaca dari token design system (media-intel-2027).
   ============================================================ */

(function () {
  'use strict';

  const network = {
    camera: { y: 40, factor: 1.15 },
    particles: { perEdge: 3, speed: 0.006, width: 1.8 },
    nodes: [],
    edges: [],
    metadata: { context: 'ana-cluster-network', generatedAt: new Date().toISOString() },
  };

  /* ── Tokens ── */
  function css(name, fallback) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback || '';
  }

  const TOKEN = {
    background: css('--background', '#0b0d0f'),
    card: css('--card', '#111215'),
    border: css('--border', '#25282A'),
    foreground: css('--foreground', '#F2F3F4'),
    muted: css('--muted-foreground', '#B6B7B8'),
    primary: css('--primary', '#EA2728'),
  };

  function saturated(color) {
    try {
      const c = new THREE.Color(color);
      c.multiplyScalar(0.9);
      return '#' + c.getHexString();
    } catch (error) {
      return color;
    }
  }

  const CLUSTERS = [
    { id: 'C1', name: 'Group 1', label: 'Parlemen', token: '--chart-1' },
    { id: 'C2', name: 'Group 2', label: 'Ekonomi', token: '--chart-2' },
    { id: 'C3', name: 'Group 3', label: 'Pemda', token: '--chart-3' },
    { id: 'C4', name: 'Group 4', label: 'Media', token: '--chart-4' },
    { id: 'C5', name: 'Group 5', label: 'Akademisi', token: '--chart-5' },
    { id: 'C6', name: 'Group 6', label: 'Komunitas', token: '--chart-6' },
    { id: 'C7', name: 'Group 7', label: 'Korporasi', token: '--chart-7' },
    { id: 'C8', name: 'Group 8', label: 'Lingkungan', token: '--chart-8' },
  ];

  const CLUSTER_COLOR = {};
  CLUSTERS.forEach((cluster) => {
    cluster.color = css(cluster.token, TOKEN.primary);
    CLUSTER_COLOR[cluster.id] = cluster.color;
  });

  const clusterOf = (id) => CLUSTERS.find((cluster) => cluster.id === id) || CLUSTERS[0];

  /* ── Data ── */
  const RAW_NODES = [
    ['Congress', 'C1', 34, 'Organisation', 11, 0.105],
    ['Supreme Court', 'C1', 16, 'Institution', 6, 0.041],
    ['Putin', 'C1', 14, 'Person', 4, 0.017],
    ['Dewan Perwakilan Daerah', 'C1', 12, 'Institution', 4, 0.055],
    ['Dekananto Eko Purwono', 'C1', 9, 'Person', 1, 0.0],
    ['Gopi Adusumilli', 'C1', 8, 'Person', 1, 0.0],
    ['Chinese', 'C2', 30, 'Community', 10, 0.106],
    ['Google', 'C2', 24, 'Organisation', 6, 0.076],
    ['Business', 'C2', 18, 'Topic', 5, 0.022],
    ['Markets', 'C2', 15, 'Topic', 4, 0.018],
    ['Financial Information', 'C2', 10, 'Topic', 3, 0.011],
    ['Stock Valuation', 'C2', 8, 'Topic', 2, 0.006],
    ['American', 'C3', 26, 'Community', 9, 0.232],
    ['Polres', 'C3', 20, 'Institution', 9, 0.128],
    ['Forkopimda', 'C3', 18, 'Institution', 8, 0.076],
    ['Polisi Daerah Jawa Barat', 'C3', 22, 'Institution', 8, 0.231],
    ['Polisi Daerah Jawa Timur', 'C3', 16, 'Institution', 5, 0.006],
    ['Dinas Kesehatan', 'C3', 15, 'Institution', 5, 0.032],
    ['Kompas.com', 'C4', 21, 'Media', 7, 0.052],
    ['Detik.com', 'C4', 19, 'Media', 6, 0.044],
    ['Antara', 'C4', 15, 'Media', 5, 0.031],
    ['CNN Indonesia', 'C4', 13, 'Media', 4, 0.024],
    ['Kumparan', 'C4', 11, 'Media', 3, 0.014],
    ['Alice Huang', 'C5', 22, 'Person', 8, 0.019],
    ['Abdul El-Sayed', 'C5', 17, 'Person', 6, 0.192],
    ['Jensen Huang', 'C5', 14, 'Person', 4, 0.009],
    ['Colette Kress', 'C5', 9, 'Person', 3, 0.0],
    ['Muslim', 'C6', 18, 'Community', 8, 0.239],
    ['Americans', 'C6', 16, 'Community', 9, 0.049],
    ['Social', 'C6', 12, 'Topic', 3, 0.036],
    ['Community News', 'C6', 8, 'Topic', 2, 0.008],
    ['Trumps', 'C7', 16, 'Person', 6, 0.013],
    ['Pertambangan Minyak Dan Gas Bumi Negara', 'C7', 13, 'Organisation', 6, 0.115],
    ['Carbonita', 'C7', 9, 'Organisation', 3, 0.041],
    ['Mabes Polri', 'C7', 15, 'Institution', 6, 0.072],
    ['Karhutla', 'C8', 20, 'Topic', 7, 0.062],
    ['BMKG', 'C8', 14, 'Institution', 5, 0.028],
    ['Warga', 'C8', 11, 'Community', 4, 0.019],
    ['Cirebon', 'C8', 9, 'Location', 3, 0.007],
  ];

  const RAW_LINKS = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [2, 3],
    [6, 7], [6, 8], [6, 9], [7, 10], [8, 9], [9, 11], [10, 11], [7, 11],
    [12, 13], [12, 14], [12, 15], [13, 14], [13, 16], [15, 16], [14, 15], [15, 17], [13, 17],
    [18, 19], [18, 20], [18, 21], [19, 20], [20, 22], [19, 22], [21, 22],
    [23, 24], [23, 25], [23, 26], [24, 25], [24, 26], [25, 26],
    [27, 28], [27, 29], [28, 30], [29, 30], [27, 30],
    [31, 32], [31, 33], [31, 34], [32, 34], [33, 35], [34, 35], [32, 35],
    [36, 37], [36, 38], [37, 39], [38, 39], [36, 39],
    [0, 12], [6, 18], [12, 18], [23, 27], [31, 36], [18, 23], [3, 20], [15, 13],
    [7, 24], [6, 31], [27, 23], [19, 0], [12, 32], [30, 33],
  ];

  network.nodes = RAW_NODES.map((row, index) => ({
    id: 'n' + index,
    name: row[0],
    cluster: row[1],
    val: row[2],
    type: row[3],
    degree: row[4],
    betweenness: row[5],
  }));

  network.edges = RAW_LINKS.map((pair, index) => ({
    id: 'e' + index,
    source: 'n' + pair[0],
    target: 'n' + pair[1],
    value: 1 + (index % 3),
  }));

  const NODE_BY_ID = {};
  network.nodes.forEach((node) => { NODE_BY_ID[node.id] = node; });

  /* ── State ── */
  let graph = null;
  let hovered = null;
  let selected = null;
  let searchTerm = '';
  let particlesOn = true;
  let idleTween = null;

  const neighbours = new Set();
  const dimColor = () => TOKEN.card;

  /* ── Styling ── */
  function isDimmed(node) {
    if (searchTerm) return !node.__hit;
    if (hovered) return !neighbours.has(node);
    return false;
  }

  function applyStyles() {
    if (!graph) return;
    const hoverId = hovered ? hovered.id : null;

    graph
      .nodeColor((node) => (isDimmed(node) ? dimColor() : (CLUSTER_COLOR[node.cluster] || TOKEN.primary)))
      .nodeOpacity(0.95)
      .linkOpacity(0.45)
      .linkColor((link) => {
        const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
        const targetId = typeof link.target === 'object' ? link.target.id : link.target;
        return hoverId && (sourceId === hoverId || targetId === hoverId) ? TOKEN.primary : TOKEN.border;
      })
      .linkWidth((link) => {
        const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
        const targetId = typeof link.target === 'object' ? link.target.id : link.target;
        return hoverId && (sourceId === hoverId || targetId === hoverId) ? 1.7 : 0.5;
      })
      .linkDirectionalParticles((link) => {
        if (!particlesOn) return 0;
        const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
        const targetId = typeof link.target === 'object' ? link.target.id : link.target;
        return hoverId && (sourceId === hoverId || targetId === hoverId) ? 6 : network.particles.perEdge;
      });
  }

  /* ── Hover ── */
  const pointer = { x: 0, y: 0 };

  document.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    const tooltip = document.getElementById('tooltip');
    if (tooltip && !tooltip.hidden) {
      tooltip.style.left = (pointer.x + 14) + 'px';
      tooltip.style.top = (pointer.y + 14) + 'px';
    }
  });

  function onHover(node) {
    const tooltip = document.getElementById('tooltip');

    if (!node) {
      hovered = null;
      neighbours.clear();
      if (tooltip) tooltip.hidden = true;
      applyStyles();
      return;
    }

    hovered = node;
    neighbours.clear();
    neighbours.add(node);
    network.edges.forEach((link) => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      if (sourceId === node.id) neighbours.add(NODE_BY_ID[targetId]);
      if (targetId === node.id) neighbours.add(NODE_BY_ID[sourceId]);
    });

    if (tooltip) {
      const cluster = clusterOf(node.cluster);
      tooltip.innerHTML = '<b>' + node.name + '</b><small>' + cluster.name + ' · ' + node.type + ' · degree ' + node.degree + '</small>';
      tooltip.style.left = (pointer.x + 14) + 'px';
      tooltip.style.top = (pointer.y + 14) + 'px';
      tooltip.hidden = false;
    }

    applyStyles();
  }

  /* ── Click ── */
  function openPanel(node) {
    const panel = document.getElementById('nodePanel');
    if (!panel) return;

    const cluster = clusterOf(node.cluster);
    const initials = node.name.split(/\s+/).slice(0, 2).map((word) => word.charAt(0)).join('').toUpperCase();

    document.getElementById('panelAvatar').textContent = initials || 'A';
    document.getElementById('panelAvatar').style.setProperty('--tone', cluster.color);
    document.getElementById('panelName').textContent = node.name;
    document.getElementById('panelMeta').textContent = cluster.name + ' · ' + node.type;
    document.getElementById('pmDegree').textContent = String(node.degree);
    document.getElementById('pmBetween').textContent = node.betweenness.toFixed(3);

    const links = network.edges.filter((link) => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      return sourceId === node.id || targetId === node.id;
    });

    document.getElementById('pmLinks').textContent = String(links.length);

    const box = document.getElementById('panelNeighbours');
    box.innerHTML = links.slice(0, 6).map((link) => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      const other = NODE_BY_ID[sourceId === node.id ? targetId : sourceId];
      if (!other) return '';
      return '<div class="panel-row"><i style="--tone:' + clusterOf(other.cluster).color + '"></i><span>' + other.name + '</span><b>' + other.degree + '</b></div>';
    }).join('') || '<div class="panel-row"><span>Tidak ada relasi</span></div>';

    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
  }

  function closePanel() {
    const panel = document.getElementById('nodePanel');
    if (!panel) return;
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    selected = null;
  }

  function onClick(node) {
    stopIdleDrift();
    if (!node) {
      closePanel();
      hovered = null;
      neighbours.clear();
      applyStyles();
      return;
    }
    selected = node;
    openPanel(node);
  }

  /* ── Camera ── */
  function frameNetwork(duration) {
    if (!graph) return;
    const cam = graph.camera();
    const controls = graph.controls();
    const target = controls && controls.target ? controls.target : new THREE.Vector3();

    graph.zoomToFit(0, 60);
    const distance = cam.position.distanceTo(target) * 1.05;
    const height = distance * 0.22;

    if (!duration || typeof gsap === 'undefined') {
      cam.position.set(target.x, target.y + height, target.z + distance);
      if (controls) controls.update();
      return;
    }

    gsap.to(cam.position, {
      x: target.x,
      y: target.y + height,
      z: target.z + distance,
      duration,
      ease: 'power2.inOut',
      onUpdate: () => controls && controls.update(),
    });
  }

  function startIdleDrift() {
    if (!graph || typeof gsap === 'undefined' || idleTween) return;
    const cam = graph.camera();
    const controls = graph.controls();
    const target = controls && controls.target ? controls.target.clone() : new THREE.Vector3();
    const offset = cam.position.clone().sub(target);
    const radius = Math.max(120, Math.hypot(offset.x, offset.z));
    const height = offset.y;
    const startAngle = Math.atan2(offset.x, offset.z);

    idleTween = gsap.to({ angle: 0 }, {
      angle: Math.PI * 2,
      duration: 120,
      repeat: -1,
      ease: 'none',
      onUpdate() {
        const angle = startAngle + this.targets()[0].angle;
        cam.position.set(target.x + Math.sin(angle) * radius, target.y + height, target.z + Math.cos(angle) * radius);
        cam.lookAt(target);
        if (controls) controls.update();
      },
    });
  }

  function stopIdleDrift() {
    if (idleTween) {
      idleTween.kill();
      idleTween = null;
    }
  }

  /* ── Search ── */
  function applySearch(term) {
    searchTerm = term.trim().toLowerCase();
    network.nodes.forEach((node) => {
      node.__hit = searchTerm !== '' && node.name.toLowerCase().indexOf(searchTerm) !== -1;
    });
    applyStyles();
  }

  /* ── Exports ── */
  function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  function exportPng() {
    if (!graph) return;
    const renderer = graph.renderer();
    renderer.render(graph.scene(), graph.camera());
    const link = document.createElement('a');
    link.href = renderer.domElement.toDataURL('image/png');
    link.download = 'ana-cluster-network.png';
    link.click();
  }

  function exportJson() {
    const data = {
      metadata: network.metadata,
      nodes: network.nodes.map(({ __hit, ...node }) => node),
      edges: network.edges.map((edge) => {
        const sourceId = typeof edge.source === 'object' ? edge.source.id : edge.source;
        const targetId = typeof edge.target === 'object' ? edge.target.id : edge.target;
        return { ...edge, source: sourceId, target: targetId };
      }),
      camera: {
        x: graph.camera().position.x,
        y: graph.camera().position.y,
        z: graph.camera().position.z,
      },
    };
    download(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), 'ana-cluster-network.json');
  }

  function exportSvg() {
    if (!graph) return;
    const camera = graph.camera();
    const width = window.innerWidth;
    const height = window.innerHeight;

    const project = (node) => {
      const vector = new THREE.Vector3(node.x || 0, node.y || 0, node.z || 0).project(camera);
      return { x: (vector.x * 0.5 + 0.5) * width, y: (-vector.y * 0.5 + 0.5) * height };
    };

    const lines = network.edges.map((edge) => {
      const source = NODE_BY_ID[typeof edge.source === 'object' ? edge.source.id : edge.source];
      const target = NODE_BY_ID[typeof edge.target === 'object' ? edge.target.id : edge.target];
      if (!source || !target) return '';
      const a = project(source);
      const b = project(target);
      return '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '" stroke="' + TOKEN.border + '" stroke-width="1"/>';
    }).join('');

    const dots = network.nodes.map((node) => {
      const point = project(node);
      return '<circle cx="' + point.x.toFixed(1) + '" cy="' + point.y.toFixed(1) + '" r="' + (2 + node.val * 0.1).toFixed(1) + '" fill="' + CLUSTER_COLOR[node.cluster] + '"/>';
    }).join('');

    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '">'
      + '<rect width="100%" height="100%" fill="' + TOKEN.background + '"/>' + lines + dots + '</svg>';

    download(new Blob([svg], { type: 'image/svg+xml' }), 'ana-cluster-network.svg');
  }

  /* ── HUD ── */
  function renderHud() {
    const legend = document.getElementById('legend');
    if (legend) {
      legend.innerHTML = CLUSTERS.map((cluster) => (
        '<span class="legend__item"><span class="legend__swatch" style="--tone:' + cluster.color + '"></span><b>' + cluster.name + '</b> ' + cluster.label + '</span>'
      )).join('');
    }

    document.getElementById('statNodes').textContent = String(network.nodes.length);
    document.getElementById('statEdges').textContent = String(network.edges.length);
  }

  function bindControls() {
    const toggle = (button, onChange) => {
      if (!button) return;
      button.addEventListener('click', () => {
        const next = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(next));
        button.classList.toggle('is-on', next);
        onChange(next);
      });
    };

    toggle(document.getElementById('tbLabels'), () => {
      showToast('Label entity mengikuti tooltip hover');
    });

    toggle(document.getElementById('tbParticles'), (value) => {
      particlesOn = value;
      applyStyles();
    });

    toggle(document.getElementById('tbBloom'), () => {
      showToast('Efek glow mengikuti warna cluster');
    });

    document.getElementById('tbReforce')?.addEventListener('click', () => {
      graph.d3ReheatSimulation();
      setTimeout(() => frameNetwork(0.9), 900);
      showToast('Layout force dihitung ulang');
    });

    document.getElementById('tbFit')?.addEventListener('click', () => frameNetwork(0.9));
    document.getElementById('tbPng')?.addEventListener('click', exportPng);
    document.getElementById('tbSvg')?.addEventListener('click', exportSvg);
    document.getElementById('tbJson')?.addEventListener('click', exportJson);

    document.getElementById('tbFull')?.addEventListener('click', () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });

    document.getElementById('panelClose')?.addEventListener('click', closePanel);

    document.getElementById('panelEgo')?.addEventListener('click', () => {
      if (!selected) return;
      const keep = new Set([selected.id]);
      const links = network.edges.filter((link) => {
        const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
        const targetId = typeof link.target === 'object' ? link.target.id : link.target;
        const hit = sourceId === selected.id || targetId === selected.id;
        if (hit) {
          keep.add(sourceId);
          keep.add(targetId);
        }
        return hit;
      });
      graph.graphData({ nodes: network.nodes.filter((node) => keep.has(node.id)), links });
      setTimeout(() => frameNetwork(0.8), 400);
      showToast('Ego view: ' + selected.name);
    });

    const search = document.getElementById('searchInput');
    search?.addEventListener('input', () => {
      stopIdleDrift();
      applySearch(search.value);
    });

    window.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      closePanel();
      if (search) search.value = '';
      searchTerm = '';
      applyStyles();
    });
  }

  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function hideLoading() {
    const loading = document.getElementById('loading');
    if (!loading) return;
    loading.classList.add('is-hidden');
    setTimeout(() => loading.remove(), 700);
  }

  /* ── Init ── */
  function init() {
    if (typeof ForceGraph3D === 'undefined') throw new Error('ForceGraph3D tidak termuat');

    graph = ForceGraph3D({ controlType: 'orbit' })(document.getElementById('graph-container'))
      .graphData({ nodes: network.nodes, links: network.edges })
      .backgroundColor(TOKEN.background)
      .showNavInfo(false)
      .nodeId('id')
      .nodeVal((node) => 1 + node.val / 22)
      .nodeRelSize(5)
      .nodeResolution(20)
      .nodeOpacity(0.95)
      .nodeColor((node) => (CLUSTER_COLOR[node.cluster] || TOKEN.primary))
      .linkColor(() => TOKEN.border)
      .linkOpacity(0.45)
      .linkWidth(0.5)
      .linkCurvature(0.04)
      .linkDirectionalParticles(network.particles.perEdge)
      .linkDirectionalParticleWidth(network.particles.width)
      .linkDirectionalParticleSpeed(network.particles.speed)
      .linkDirectionalParticleColor(() => TOKEN.primary)
      .warmupTicks(140)
      .cooldownTicks(320)
      .onNodeHover(onHover)
      .onNodeClick(onClick)
      .onBackgroundClick(() => onClick(null));

    graph.d3Force('charge').strength(-180);
    graph.d3Force('link').distance(45);
    graph.d3VelocityDecay(0.35);

    graph.camera().fov = 55;
    graph.camera().updateProjectionMatrix();

    graph.renderer().setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    renderHud();
    bindControls();

    ['pointerdown', 'wheel'].forEach((type) => {
      window.addEventListener(type, stopIdleDrift, { passive: true });
    });

    window.addEventListener('resize', () => {
      graph.width(window.innerWidth).height(window.innerHeight);
    });

    setTimeout(() => {
      frameNetwork(0);
      hideLoading();
      startIdleDrift();
    }, 1800);
  }

  try {
    init();
  } catch (error) {
    console.error('[ana-network]', error);
    const loading = document.getElementById('loading');
    if (loading) loading.innerHTML = '<div class="loading__inner"><p class="loading__err">Network gagal dimuat: ' + error.message + '</p></div>';
  }
})();
