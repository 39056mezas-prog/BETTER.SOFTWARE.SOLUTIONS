// 3D brand ring for the hero. Loaded only on capable devices; the SVG ring is the fallback.
import {
  WebGLRenderer, Scene, PerspectiveCamera, TorusGeometry, MeshPhysicalMaterial, Mesh,
  AmbientLight, DirectionalLight, Group, SRGBColorSpace, ACESFilmicToneMapping, PMREMGenerator,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function mountRing(host) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    canvas.remove();
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const group = new Group();
  scene.add(group);

  // Outer ring: brushed gray metal (#838386)
  const ringMat = new MeshPhysicalMaterial({ color: 0x838386, metalness: 0.9, roughness: 0.28, clearcoat: 0.4 });
  const ring = new Mesh(new TorusGeometry(2.3, 0.16, 48, 220), ringMat);
  ring.scale.set(1, 0.42, 1);
  group.add(ring);

  // Inner thin ring, black, for depth
  const inner = new Mesh(
    new TorusGeometry(1.55, 0.05, 24, 180),
    new MeshPhysicalMaterial({ color: 0x0b0b0c, metalness: 0.6, roughness: 0.35 })
  );
  inner.scale.set(1, 0.42, 1);
  group.add(inner);

  // Small blue node orbiting (the one accent)
  const node = new Mesh(
    new TorusGeometry(0.09, 0.09, 16, 32),
    new MeshPhysicalMaterial({ color: 0x1d3fd6, metalness: 0.2, roughness: 0.3, emissive: 0x0d1f78, emissiveIntensity: 0.4 })
  );
  group.add(node);

  scene.add(new AmbientLight(0xffffff, 0.4));
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 6);
  scene.add(key);

  group.rotation.z = -0.55;
  group.rotation.x = 0.35;

  let tx = 0, ty = 0, cx = 0, cy = 0;
  host.addEventListener("pointermove", (e) => {
    const r = host.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
  });

  function resize() {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(host);

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  const start = performance.now();
  let frames = 0, slow = 0, last = start;
  let dead = false;
  function tick(now) {
    if (dead) return;
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = (now - start) / 1000;
    cx += (tx - cx) * 0.04; cy += (ty - cy) * 0.04;
    group.rotation.y = Math.sin(t * 0.35) * 0.35 + cx;
    group.rotation.x = 0.35 + cy;
    const a = t * 0.6;
    node.position.set(Math.cos(a) * 2.3, Math.sin(a) * 2.3 * 0.42, 0);
    renderer.render(scene, camera);

    // Performance guard: if the first 90 frames are slow, fall back to the static ring.
    if (frames < 90) {
      frames++;
      if (now - last > 40) slow++;
      last = now;
      if (frames === 90 && slow > 30) {
        host.classList.remove("is-3d");
        dead = true;
        renderer.dispose();
        canvas.remove();
        visible = false;
      }
    }
  }
  requestAnimationFrame(tick);
  host.classList.add("is-3d");
}
