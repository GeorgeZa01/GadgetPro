import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * A generic, original gamepad built from primitives. On load the parts fly together,
 * then scrolling through the hero opens it up layer by layer (the "bench" view).
 * Kept light for phones: ~20 meshes, no shadows, capped pixel ratio, paused off-screen.
 */
export type ControllerHandle = { setProgress: (p: number) => void; dispose: () => void };

const C = {
  shell: 0x16213f,
  shellBack: 0x0e1730,
  pcb: 0x1b3f9e,
  trace: 0xffc928,
  chip: 0x0b1226,
  blue: 0x3d7bff,
  yellow: 0xffc928,
  stick: 0x0f1628,
  metal: 0xb9c3d8,
};

function outline(): THREE.Vector2[] {
  const right = new THREE.CurvePath<THREE.Vector2>();
  const v = (x: number, y: number) => new THREE.Vector2(x, y);
  right.add(new THREE.LineCurve(v(0, 0.95), v(1.15, 0.95)));
  right.add(new THREE.QuadraticBezierCurve(v(1.15, 0.95), v(1.95, 1.02), v(2.12, 0.5)));
  right.add(new THREE.CubicBezierCurve(v(2.12, 0.5), v(2.35, -0.2), v(2.5, -1.05), v(2.22, -1.5)));
  right.add(new THREE.QuadraticBezierCurve(v(2.22, -1.5), v(1.95, -1.85), v(1.55, -1.55)));
  right.add(new THREE.CubicBezierCurve(v(1.55, -1.55), v(1.25, -1.25), v(1.05, -0.78), v(0.62, -0.74)));
  right.add(new THREE.LineCurve(v(0.62, -0.74), v(0, -0.74)));
  const pts = right.getSpacedPoints(90);
  const left = pts.slice(1, -1).reverse().map((p) => v(-p.x, p.y));
  return [...pts, ...left];
}

const STICKS: [number, number][] = [[-0.66, -0.28], [0.66, -0.28]];

function shellShape(scale = 1, holes = true) {
  const s = new THREE.Shape(outline().map((p) => p.clone().multiplyScalar(scale)));
  if (holes) for (const [x, y] of STICKS) { const h = new THREE.Path(); h.absarc(x, y, 0.36, 0, Math.PI * 2, true); s.holes.push(h); }
  return s;
}

export function mountController(canvas: HTMLCanvasElement, opts: { reduced: boolean; mobile: boolean }): ControllerHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.mobile, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 13);

  scene.add(new THREE.HemisphereLight(0x9bb8ff, 0x0a1020, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 5, 6); scene.add(key);
  const rimBlue = new THREE.PointLight(C.blue, 40, 20); rimBlue.position.set(-5, 2, -2); scene.add(rimBlue);
  const rimSun = new THREE.PointLight(C.yellow, 22, 18); rimSun.position.set(5, -3, 1); scene.add(rimSun);

  const mat = {
    shell: new THREE.MeshPhysicalMaterial({ color: C.shell, roughness: 0.32, metalness: 0.15, clearcoat: 0.8, clearcoatRoughness: 0.25 }),
    back: new THREE.MeshStandardMaterial({ color: C.shellBack, roughness: 0.55, metalness: 0.1 }),
    pcb: new THREE.MeshStandardMaterial({ color: C.pcb, roughness: 0.6, metalness: 0.1 }),
    trace: new THREE.MeshStandardMaterial({ color: C.trace, roughness: 0.3, metalness: 0.9 }),
    chip: new THREE.MeshStandardMaterial({ color: C.chip, roughness: 0.4 }),
    stick: new THREE.MeshStandardMaterial({ color: C.stick, roughness: 0.7 }),
    ring: new THREE.MeshStandardMaterial({ color: C.blue, emissive: C.blue, emissiveIntensity: 0.9 }),
    sun: new THREE.MeshStandardMaterial({ color: C.yellow, emissive: C.yellow, emissiveIntensity: 0.35, roughness: 0.35 }),
    metal: new THREE.MeshStandardMaterial({ color: C.metal, roughness: 0.25, metalness: 1 }),
  };
  const geos: THREE.BufferGeometry[] = [];
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material) => { geos.push(g); return new THREE.Mesh(g, m); };
  const ext = (shape: THREE.Shape, depth: number, bevel: number) =>
    new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 24 });

  const root = new THREE.Group();
  scene.add(root);

  // Each part: group + where it sits assembled (z) + where it floats when opened.
  type Part = { g: THREE.Object3D; z: number; open: THREE.Vector3; spin: number };
  const parts: Part[] = [];
  const part = (g: THREE.Object3D, z: number, open: [number, number, number], spin = 0) => {
    g.position.z = z; root.add(g); parts.push({ g, z, open: new THREE.Vector3(...open), spin });
  };

  // Back shell
  const back = mesh(ext(shellShape(1, false), 0.32, 0.12), mat.back);
  part(back, -0.62, [0, -0.1, -2.6], -0.08);

  // Battery
  const batt = new THREE.Group();
  const cell = mesh(new THREE.CapsuleGeometry(0.22, 1.1, 6, 16), mat.metal); cell.rotation.z = Math.PI / 2;
  const band = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.5, 24), mat.sun); band.rotation.z = Math.PI / 2;
  batt.add(cell, band); batt.position.y = 0.32;
  part(batt, -0.22, [0, 0.35, -1.35], 0.12);

  // PCB with chips and gold traces
  const pcb = new THREE.Group();
  pcb.add(mesh(new THREE.ExtrudeGeometry(shellShape(0.88, false), { depth: 0.06, bevelEnabled: false, curveSegments: 24 }), mat.pcb));
  const chipG = new THREE.BoxGeometry(1, 1, 1); geos.push(chipG);
  [[0, 0.3, 0.5, 0.42], [-0.3, -0.25, 0.22, 0.22], [0.32, -0.22, 0.26, 0.18], [1.35, 0.3, 0.2, 0.2], [-1.35, 0.3, 0.2, 0.2]].forEach(([x, y, w, h]) => {
    const c = new THREE.Mesh(chipG, mat.chip); c.scale.set(w, h, 0.08); c.position.set(x, y, 0.1); pcb.add(c);
  });
  for (let i = 0; i < 9; i++) {
    const t = new THREE.Mesh(chipG, mat.trace); t.scale.set(0.9 + (i % 3) * 0.35, 0.018, 0.012);
    t.position.set(i % 2 ? 0.95 : -0.95, -0.85 + i * 0.16, 0.07); t.rotation.z = (i % 2 ? 1 : -1) * 0.12; pcb.add(t);
  }
  // stick modules (the part that wears out)
  for (const [x, y] of STICKS) {
    const m = new THREE.Mesh(chipG, mat.chip); m.scale.set(0.62, 0.62, 0.3); m.position.set(x, y, 0.21); pcb.add(m);
    const coil = mesh(new THREE.TorusGeometry(0.2, 0.035, 10, 32), mat.trace); coil.position.set(x, y, 0.38); pcb.add(coil);
  }
  part(pcb, -0.02, [0, 0, 0], 0);

  // Front shell
  const front = mesh(ext(shellShape(), 0.24, 0.12), mat.shell);
  part(front, 0.4, [0, 0.12, 2.3], 0.06);

  // Thumbsticks (left one drifts)
  const sticks: THREE.Group[] = [];
  for (const [x, y] of STICKS) {
    const s = new THREE.Group();
    const stem = mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.5, 16), mat.metal); stem.rotation.x = Math.PI / 2; stem.position.z = 0.25;
    const cap = mesh(new THREE.CylinderGeometry(0.3, 0.27, 0.16, 32), mat.stick); cap.rotation.x = Math.PI / 2; cap.position.z = 0.55;
    const ring = mesh(new THREE.TorusGeometry(0.29, 0.025, 8, 40), mat.ring); ring.position.z = 0.63;
    s.add(stem, cap, ring); s.position.set(x, y, 0);
    const holder = new THREE.Group(); holder.add(s); sticks.push(s);
    part(holder, 0.42, [0, 0, 3.4], 0);
  }

  // D-pad + face buttons
  const btns = new THREE.Group();
  const padG = new THREE.BoxGeometry(0.16, 0.48, 0.12); geos.push(padG);
  const p1 = new THREE.Mesh(padG, mat.stick); const p2 = p1.clone(); p2.rotation.z = Math.PI / 2;
  const dpad = new THREE.Group(); dpad.add(p1, p2); dpad.position.set(-1.38, 0.38, 0.78); btns.add(dpad);
  const bG = new THREE.CylinderGeometry(0.11, 0.11, 0.12, 24); geos.push(bG);
  [[0, 0.2], [0.2, 0], [0, -0.2], [-0.2, 0]].forEach(([dx, dy], i) => {
    const b = new THREE.Mesh(bG, i === 0 ? mat.sun : mat.stick); b.rotation.x = Math.PI / 2; b.position.set(1.38 + dx, 0.38 + dy, 0.78); btns.add(b);
  });
  const light = mesh(new THREE.BoxGeometry(0.5, 0.05, 0.05), mat.ring); light.position.set(0, 0.62, 0.74); btns.add(light);
  part(btns, 0, [0, 0.15, 2.9], 0);

  // ---- layout + motion ----
  let w = 1, h = 1, offX = 0, offY = 0, scale = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    // phones get the canvas as its own block under the copy, so centre and fit to width
    const own = window.innerWidth < 768;
    const visW = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
    offX = own ? 0 : Math.min(2.6, camera.aspect * 1.3); offY = own ? 0.1 : -0.1; scale = own ? Math.min(1, (visW * 0.8) / 5) : 1;
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => { pointer.tx = (e.clientX / window.innerWidth) * 2 - 1; pointer.ty = (e.clientY / window.innerHeight) * 2 - 1; };
  if (!opts.mobile) window.addEventListener("pointermove", onMove, { passive: true });

  let scroll = 0, eased = 0;
  const start = performance.now();
  const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

  const frame = (now: number) => {
    const t = (now - start) / 1000;
    const intro = opts.reduced ? 0 : 1 - ease((t - 0.15) / 1.8); // 1 = exploded, settles to 0
    eased = opts.reduced ? scroll : eased + (scroll - eased) * 0.08;
    const open = Math.max(intro, eased);
    pointer.x += (pointer.tx - pointer.x) * 0.05; pointer.y += (pointer.ty - pointer.y) * 0.05;

    root.position.set(offX * (1 - eased * 0.75), offY + (opts.reduced ? 0 : Math.sin(t * 1.1) * 0.08), 0);
    root.scale.setScalar(scale * (1 - open * 0.12));
    root.rotation.set(-0.42 - open * 0.45 + pointer.y * 0.18, -0.32 + open * 0.55 + pointer.x * 0.3, 0.06 - open * 0.08);

    for (const p of parts) {
      p.g.position.set(p.open.x * open, p.open.y * open, p.z + p.open.z * open);
      p.g.rotation.z = p.spin * open;
    }
    // stick drift: the left stick wanders, the right one holds centre
    const drift = opts.reduced ? 0 : (0.5 + 0.5 * Math.sin(t * 0.6));
    sticks[0].rotation.set(Math.sin(t * 2.3) * 0.18 * drift, Math.cos(t * 1.7) * 0.14 * drift, 0);
    renderer.render(scene, camera);
  };

  let raf = 0, running = false;
  const loop = (now: number) => { frame(now); raf = requestAnimationFrame(loop); };
  const play = () => { if (!running && !opts.reduced) { running = true; raf = requestAnimationFrame(loop); } };
  const pause = () => { running = false; cancelAnimationFrame(raf); };
  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
  io.observe(canvas);
  const onVis = () => (document.hidden ? pause() : play());
  document.addEventListener("visibilitychange", onVis);
  frame(performance.now());

  return {
    setProgress: (p) => { scroll = p; if (opts.reduced) frame(performance.now()); },
    dispose: () => {
      pause(); io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis);
      geos.forEach((g) => g.dispose()); Object.values(mat).forEach((m) => m.dispose());
      envTex.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
