import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import type { Phase } from "../types";

type Spec = {
  name: string;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  accent?: boolean;
};

const TOWERS: Spec[] = [
  { name: "Signal Spire", x: 0, z: 0, w: 0.82, d: 0.82, h: 3.35, accent: true },
  { name: "North Block", x: -1.15, z: 0.32, w: 0.68, d: 0.58, h: 2.15, accent: true },
  { name: "Lumen", x: 1.08, z: 0.18, w: 0.58, d: 0.66, h: 2.5, accent: true },
  { name: "Atlas", x: -0.28, z: -1.18, w: 1.05, d: 0.66, h: 1.55 },
  { name: "Circuit House", x: 1.32, z: -0.92, w: 0.52, d: 0.52, h: 1.95 },
  { name: "Harbor", x: -1.55, z: -0.62, w: 0.48, d: 0.48, h: 1.22 },
  { name: "Relay", x: 0.52, z: 1.18, w: 0.46, d: 0.46, h: 1.72 },
  { name: "Keel", x: -0.95, z: 1.18, w: 0.7, d: 0.42, h: 1.12 },
  { name: "Arc", x: 1.72, z: 0.82, w: 0.4, d: 0.4, h: 2.65 },
  { name: "Dock", x: -1.95, z: 0.48, w: 0.38, d: 0.52, h: 0.92 },
  { name: "Node", x: 0.12, z: -1.72, w: 0.44, d: 0.44, h: 1.38 },
  { name: "West Pier", x: -2.2, z: -0.12, w: 0.36, d: 0.36, h: 1.62 },
  { name: "East Yard", x: 2.18, z: -0.22, w: 0.5, d: 0.38, h: 1.08 },
  { name: "Vault", x: 0.92, z: -1.55, w: 0.58, d: 0.46, h: 0.82 },
  { name: "Beacon", x: -0.55, z: 1.72, w: 0.34, d: 0.34, h: 2.05 },
];

function faceTexture(seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  ctx.fillStyle = "#101820";
  ctx.fillRect(0, 0, 64, 128);
  const cols = 3;
  const rows = 8;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const n = (seed + r * 3 + c * 5) % 9;
      ctx.fillStyle = n > 4 ? "#b8fff8" : n > 2 ? "#1ad4c8" : "#1a2c34";
      ctx.fillRect(7 + c * 18, 8 + r * 14, 10, 8);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

type TowerRec = {
  name: string;
  group: THREE.Group;
  body: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  h: number;
  hover: number;
  tex: THREE.Texture;
};

export function CityScene({
  phase,
  pulse,
  onHover,
  yawLabel,
}: {
  phase: Phase;
  pulse: number;
  onHover: (name: string) => void;
  yawLabel: RefObject<HTMLElement | null>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(phase);
  const pulseRef = useRef(pulse);
  const hoverRef = useRef(onHover);
  const yawRef = useRef(yawLabel);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  useEffect(() => {
    pulseRef.current = pulse;
  }, [pulse]);
  useEffect(() => {
    hoverRef.current = onHover;
  }, [onHover]);
  useEffect(() => {
    yawRef.current = yawLabel;
  }, [yawLabel]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = wrap.clientWidth < 860;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      wrap.dataset.gl = "fail";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 2));
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    renderer.setClearColor(0x060a0e, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = "gl";
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060a0e);
    scene.fog = new THREE.Fog(0x060a0e, 9, 24);

    const camera = new THREE.PerspectiveCamera(38, wrap.clientWidth / Math.max(wrap.clientHeight, 1), 0.1, 80);

    scene.add(new THREE.AmbientLight(0x9fd4dc, 0.28));
    const key = new THREE.DirectionalLight(0xf4fffe, 1.15);
    key.position.set(5, 9, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x1ad4c8, 0.7);
    rim.position.set(-7, 4, -5);
    scene.add(rim);
    const core = new THREE.PointLight(0x1ad4c8, 12, 14, 2);
    core.position.set(0.2, 2.4, 0.2);
    scene.add(core);

    const city = new THREE.Group();
    city.position.x = narrow ? 0 : 1.35;
    scene.add(city);

    const towers: TowerRec[] = TOWERS.map((spec, index) => {
      const tex = faceTexture(index + 2);
      const mat = new THREE.MeshStandardMaterial({
        color: spec.accent ? 0xc5fff8 : 0x9eafb8,
        map: tex,
        emissive: new THREE.Color(0x1ad4c8),
        emissiveMap: tex,
        emissiveIntensity: 0.55,
        roughness: 0.62,
        metalness: 0.22,
      });
      const group = new THREE.Group();
      group.position.set(spec.x, 0, spec.z);
      const body = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h, spec.d), mat);
      body.position.y = spec.h / 2;
      body.userData = { index };
      group.add(body);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(spec.w + 0.06, 0.06, spec.d + 0.06),
        new THREE.MeshStandardMaterial({ color: 0x1c2a32, roughness: 0.4, metalness: 0.5 }),
      );
      cap.position.y = spec.h + 0.03;
      group.add(cap);

      if (spec.h > 1.5) {
        const mast = new THREE.Mesh(
          new THREE.CylinderGeometry(0.015, 0.015, 0.42, 6),
          new THREE.MeshStandardMaterial({ color: 0xd8fffc, emissive: 0x1ad4c8, emissiveIntensity: 0.4 }),
        );
        mast.position.y = spec.h + 0.26;
        group.add(mast);
        const tip = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xe8fffd }),
        );
        tip.position.y = spec.h + 0.48;
        group.add(tip);
      }

      if (spec.accent) {
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(spec.w + 0.02, spec.h + 0.02, spec.d + 0.02)),
          new THREE.LineBasicMaterial({ color: 0x7ef6ee, transparent: true, opacity: 0.45 }),
        );
        edges.position.y = spec.h / 2;
        group.add(edges);
      }

      group.scale.y = reduce ? 1 : 0.02;
      city.add(group);
      return { name: spec.name, group, body, mat, h: spec.h, hover: 0, tex };
    });

    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(6.2, 64),
      new THREE.MeshBasicMaterial({ color: 0x04070a, transparent: true, opacity: 0.72 }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.002;
    city.add(disc);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 22),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uTime;
          void main() {
            vec2 p = vUv - 0.5;
            float dist = length(p);
            vec2 g = abs(fract(vUv * 30.0) - 0.5);
            float line = smoothstep(0.045, 0.0, min(g.x, g.y));
            float sweep = smoothstep(0.06, 0.0, abs(fract(vUv.y * 1.4 - uTime * 0.07) - 0.5) - 0.42);
            float fade = smoothstep(0.5, 0.08, dist);
            vec3 col = vec3(0.10, 0.83, 0.78);
            float alpha = (line * 0.42 + sweep * 0.28) * fade;
            gl_FragColor = vec4(col, alpha);
          }
        `,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.001;
    city.add(floor);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.8, 0.35, 1.6),
      new THREE.Vector3(-2.4, 0.15, 4.4),
      new THREE.Vector3(1.6, 1.1, 4.1),
      new THREE.Vector3(4.8, 2.4, 1.2),
      new THREE.Vector3(4.2, 3.5, -1.8),
      new THREE.Vector3(1.4, 3.9, -3.4),
    ]);
    const orbit = new THREE.Group();
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 90, 0.028, 8, false),
      new THREE.MeshBasicMaterial({ color: 0x1ad4c8 }),
    );
    orbit.add(tube);
    const packet = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xf4fffe }),
    );
    orbit.add(packet);
    const packet2 = packet.clone();
    orbit.add(packet2);
    city.add(orbit);

    const count = narrow ? 160 : 380;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.2 + Math.random() * 5.5;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.random() * 5.2;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0x7ef6ee,
        size: narrow ? 2.4 : 1.8,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
      }),
    );
    city.add(points);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.4, 48),
      new THREE.MeshBasicMaterial({
        color: 0x7ef6ee,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.visible = false;
    city.add(ring);

    const marker = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.58, 40),
      new THREE.MeshBasicMaterial({ color: 0x1ad4c8, side: THREE.DoubleSide, transparent: true, opacity: 0 }),
    );
    marker.rotation.x = -Math.PI / 2;
    marker.position.y = 0.03;
    city.add(marker);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(2, 2);
    const bodies = towers.map((t) => t.body);

    let yaw = 0.62;
    let targetYaw = 0.62;
    let dragging = false;
    let lastX = 0;
    let moved = 0;
    let flash = 0;
    let seenPulse = pulseRef.current;
    let hovered = "";
    let ringLife = 0;
    let frame = 0;
    let stopped = false;

    const clock = new THREE.Clock();

    function resize() {
      if (!wrap) return;
      const w = wrap.clientWidth;
      const h = Math.max(wrap.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      city.position.x = w < 860 ? 0 : 1.35;
    }

    function pointerNdc(event: PointerEvent) {
      const rect = wrap!.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function pick() {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(bodies, false);
      return hits[0]?.object as THREE.Mesh | undefined;
    }

    function onDown(event: PointerEvent) {
      if (event.button !== 0) return;
      dragging = true;
      moved = 0;
      lastX = event.clientX;
      pointerNdc(event);
      wrap!.style.cursor = "grabbing";
    }

    function onMove(event: PointerEvent) {
      pointerNdc(event);
      if (!dragging) return;
      const dx = event.clientX - lastX;
      moved += Math.abs(dx);
      lastX = event.clientX;
      targetYaw += dx * 0.0055;
    }

    function igniteAt(mesh: THREE.Mesh) {
      const rec = towers.find((t) => t.body === mesh);
      if (!rec) return;
      ring.visible = true;
      ring.position.set(rec.group.position.x, 0.05, rec.group.position.z);
      ring.scale.setScalar(1);
      (ring.material as THREE.MeshBasicMaterial).opacity = 0.9;
      ringLife = 1;
      rec.hover = 1;
      flash = Math.max(flash, 0.45);
    }

    function onUp() {
      if (dragging && moved < 6) {
        const hit = pick();
        if (hit) igniteAt(hit);
      }
      dragging = false;
      wrap!.style.cursor = "grab";
    }

    function onDbl() {
      targetYaw = 0.62;
    }

    function onKey(event: KeyboardEvent) {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.key === "ArrowLeft") targetYaw -= 0.18;
      if (event.key === "ArrowRight") targetYaw += 0.18;
    }

    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    wrap.addEventListener("dblclick", onDbl);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", resize);

    const floorMat = floor.material as THREE.ShaderMaterial;

    function tick() {
      if (stopped) return;
      frame = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      floorMat.uniforms.uTime.value = t;

      if (pulseRef.current !== seenPulse) {
        seenPulse = pulseRef.current;
        flash = 1;
        ring.visible = true;
        ring.position.set(0, 0.05, 0);
        ring.scale.setScalar(1);
        (ring.material as THREE.MeshBasicMaterial).opacity = 1;
        ringLife = 1;
      }
      flash = Math.max(0, flash - 0.008);

      if (!reduce && !dragging) targetYaw += 0.00115;
      yaw += (targetYaw - yaw) * 0.06;
      const label = yawRef.current.current;
      if (label) label.textContent = yaw.toFixed(2);

      const radius = narrow ? 12.4 : 11.2;
      const bob = reduce ? 0 : Math.sin(t * 0.35) * 0.12;
      camera.position.set(Math.sin(yaw) * radius, 3.15 + bob, Math.cos(yaw) * radius);
      camera.lookAt(city.position.x, 1.15, 0);

      if (!dragging) {
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(bodies, false)[0]?.object as THREE.Mesh | undefined;
        const rec = hit ? towers.find((tower) => tower.body === hit) : undefined;
        const name = rec?.name ?? "";
        if (name !== hovered) {
          hovered = name;
          hoverRef.current(name);
        }
        wrap!.style.cursor = name ? "pointer" : "grab";
        towers.forEach((tower) => {
          const goal = tower.body === hit ? 1 : 0;
          tower.hover += (goal - tower.hover) * 0.12;
        });
        if (rec) {
          marker.position.set(rec.group.position.x, 0.04, rec.group.position.z);
          (marker.material as THREE.MeshBasicMaterial).opacity = 0.85;
        } else {
          (marker.material as THREE.MeshBasicMaterial).opacity *= 0.9;
        }
      }

      const live = phaseRef.current === "reserved" ? 0.55 : phaseRef.current === "listening" ? 0.22 : 0;
      towers.forEach((tower, i) => {
        const grow = reduce ? 1 : Math.min(1, Math.max(0, (t - i * 0.07) / 1.05));
        const eased = 1 - (1 - grow) ** 3;
        tower.group.scale.y = 0.02 + eased * 0.98;
        const flicker = 0.48 + Math.sin(t * 2.1 + i) * 0.07;
        tower.mat.emissiveIntensity = flicker + live + tower.hover * 1.55 + flash * 1.7;
      });

      if (!reduce) orbit.rotation.y = t * 0.12;
      const p1 = curve.getPointAt((t * 0.07) % 1);
      const p2 = curve.getPointAt((t * 0.07 + 0.45) % 1);
      packet.position.copy(p1);
      packet2.position.copy(p2);

      const attr = points.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i += 1) {
        let y = attr.getY(i) + (reduce ? 0 : 0.006 + (i % 5) * 0.001);
        if (y > 5.4) y = 0;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;

      if (ringLife > 0) {
        ringLife -= 0.012;
        const k = 1 - ringLife;
        ring.scale.setScalar(1 + k * 7);
        (ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, ringLife);
        ring.visible = ringLife > 0.02;
      }

      core.intensity = 8 + Math.sin(t * 1.6) * 2 + flash * 10 + live * 4;
      renderer.render(scene, camera);
    }

    resize();
    tick();

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("dblclick", onDbl);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", resize);
      towers.forEach((tower) => {
        tower.tex.dispose();
        tower.mat.dispose();
        tower.body.geometry.dispose();
      });
      pGeo.dispose();
      (points.material as THREE.Material).dispose();
      floor.geometry.dispose();
      floorMat.dispose();
      tube.geometry.dispose();
      (tube.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={wrapRef} className="city" aria-hidden="true" />;
}
