import { useEffect, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import type { Phase, TowerInfo } from "../types";

interface BuildingSpec {
  name: string;
  sector: string;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  accent?: boolean;
  stepped?: boolean;
  spire?: boolean;
  crown?: boolean;
}

const BUILDINGS: BuildingSpec[] = [
  // Core District
  { name: "Signal Spire", sector: "CORE · 01", x: 0, z: 0, w: 0.88, d: 0.88, h: 3.75, accent: true, stepped: true, spire: true, crown: true },
  { name: "Nexus Tower", sector: "CORE · 02", x: -1.18, z: 0.36, w: 0.72, d: 0.62, h: 2.55, accent: true, stepped: true, crown: true },
  { name: "Lumen Vertex", sector: "CORE · 03", x: 1.15, z: 0.24, w: 0.64, d: 0.7, h: 2.85, accent: true, spire: true, crown: true },
  { name: "Aegis Monolith", sector: "CORE · 04", x: -0.26, z: -1.24, w: 1.06, d: 0.68, h: 1.85, stepped: true },
  { name: "Relay One", sector: "CORE · 05", x: 0.56, z: 1.24, w: 0.52, d: 0.52, h: 2.05, accent: true, spire: true },

  // Mid-Ring Architecture
  { name: "Circuit House", sector: "GRID · 06", x: 1.45, z: -0.96, w: 0.58, d: 0.58, h: 2.25, stepped: true },
  { name: "Harbor Gate", sector: "GRID · 07", x: -1.62, z: -0.68, w: 0.54, d: 0.54, h: 1.48 },
  { name: "Keel Exchange", sector: "GRID · 08", x: -1.02, z: 1.3, w: 0.76, d: 0.46, h: 1.32 },
  { name: "Arc Sovereign", sector: "GRID · 09", x: 1.82, z: 0.88, w: 0.48, d: 0.48, h: 2.95, accent: true, spire: true, crown: true },
  { name: "Node Bastion", sector: "GRID · 10", x: 0.14, z: -1.85, w: 0.5, d: 0.5, h: 1.68 },
  { name: "Beacon North", sector: "GRID · 11", x: -0.62, z: 1.85, w: 0.42, d: 0.42, h: 2.35, spire: true },
  { name: "Prism Hall", sector: "GRID · 12", x: -1.96, z: 0.65, w: 0.46, d: 0.58, h: 1.22 },
  { name: "Vault Sector", sector: "GRID · 13", x: 1.02, z: -1.72, w: 0.64, d: 0.5, h: 1.12 },

  // Outer Skyline Silhouette
  { name: "West Pier", sector: "OUTER · 14", x: -2.42, z: -0.18, w: 0.44, d: 0.44, h: 1.86, stepped: true },
  { name: "East Yard", sector: "OUTER · 15", x: 2.36, z: -0.26, w: 0.56, d: 0.44, h: 1.34 },
  { name: "Vector Nine", sector: "OUTER · 16", x: -1.65, z: -1.75, w: 0.48, d: 0.48, h: 1.56 },
  { name: "Pulse Annex", sector: "OUTER · 17", x: 2.05, z: -1.65, w: 0.42, d: 0.42, h: 1.75, spire: true },
  { name: "Meridian", sector: "OUTER · 18", x: 0.25, z: 2.28, w: 0.58, d: 0.4, h: 1.44 },
  { name: "Kinetix", sector: "OUTER · 19", x: -2.18, z: 1.55, w: 0.4, d: 0.4, h: 1.92 },
  { name: "Helix Point", sector: "OUTER · 20", x: 1.52, z: 1.95, w: 0.46, d: 0.46, h: 1.62 },
  { name: "Strata", sector: "OUTER · 21", x: -0.78, z: -2.42, w: 0.52, d: 0.44, h: 1.28 },
  { name: "Datum Block", sector: "OUTER · 22", x: 2.75, z: 0.72, w: 0.38, d: 0.52, h: 1.18 },
  { name: "Terminus", sector: "OUTER · 23", x: -2.78, z: -1.05, w: 0.42, d: 0.42, h: 1.36 },
  { name: "Conduit", sector: "OUTER · 24", x: 0.92, z: -2.55, w: 0.44, d: 0.38, h: 1.48 },
];

function createFacadeTexture(seed: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Dark architectural glass & brushed steel base
  ctx.fillStyle = "#0a1016";
  ctx.fillRect(0, 0, 128, 256);

  // Subtle vertical structural mullions
  ctx.fillStyle = "#101a24";
  for (let x = 0; x < 128; x += 32) {
    ctx.fillRect(x, 0, 3, 256);
  }

  const cols = 4;
  const rows = 16;
  for (let r = 0; r < rows; r += 1) {
    const floorBand = (seed + r) % 7 === 0;
    for (let c = 0; c < cols; c += 1) {
      const n = (seed * 7 + r * 5 + c * 11) % 13;
      if (floorBand && n > 3) {
        ctx.fillStyle = "#7ef6ee";
      } else if (n > 8) {
        ctx.fillStyle = "#d8fffd";
      } else if (n > 5) {
        ctx.fillStyle = "#1ad4c8";
      } else if (n > 2) {
        ctx.fillStyle = "#15363d";
      } else {
        ctx.fillStyle = "#0e1922";
      }
      ctx.fillRect(10 + c * 28, 8 + r * 15, 16, 7);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createParticleSprite(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(232, 255, 253, 1)");
    grad.addColorStop(0.28, "rgba(126, 246, 238, 0.7)");
    grad.addColorStop(0.65, "rgba(26, 212, 200, 0.18)");
    grad.addColorStop(1, "rgba(26, 212, 200, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface TowerRecord {
  info: TowerInfo;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  x: number;
  z: number;
  h: number;
  hover: number;
  surge: number;
}

interface CitySceneProps {
  phase: Phase;
  pulse: number;
  onHover: (info: TowerInfo | null) => void;
  yawLabel: RefObject<HTMLElement | null>;
}

export function CityScene({ phase, pulse, onHover, yawLabel }: CitySceneProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [glFailed, setGlFailed] = useState(false);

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
    const isNarrow = () => wrap.clientWidth < 860;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setGlFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow() ? 1.5 : 2));
    renderer.setSize(wrap.clientWidth, Math.max(wrap.clientHeight, 1));
    renderer.setClearColor(0x05080c, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = "gl-canvas";
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05080c);
    scene.fog = new THREE.FogExp2(0x05080c, 0.048);

    const camera = new THREE.PerspectiveCamera(
      36,
      wrap.clientWidth / Math.max(wrap.clientHeight, 1),
      0.1,
      90,
    );

    // Cinematic lighting
    scene.add(new THREE.HemisphereLight(0x88f5ee, 0x09131a, 0.45));

    const keyLight = new THREE.DirectionalLight(0xeafffd, 1.35);
    keyLight.position.set(6, 11, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x1ad4c8, 0.95);
    rimLight.position.set(-8, 5, -6);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0x1ad4c8, 16, 16, 1.8);
    coreLight.position.set(0, 2.8, 0);
    scene.add(coreLight);

    const city = new THREE.Group();
    scene.add(city);

    // Shared facade textures & geometries for performance
    const facadeTextures = [1, 2, 3, 4].map((s) => createFacadeTexture(s));
    const capMaterial = new THREE.MeshStandardMaterial({
      color: 0x16222c,
      roughness: 0.35,
      metalness: 0.65,
    });
    const spireMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8fffc,
      emissive: 0x1ad4c8,
      emissiveIntensity: 0.65,
    });
    const tipMaterial = new THREE.MeshBasicMaterial({ color: 0xf4fffe });
    const crownMaterial = new THREE.MeshBasicMaterial({
      color: 0x7ef6ee,
      transparent: true,
      opacity: 0.72,
    });

    const disposables: Array<{ dispose: () => void }> = [
      ...facadeTextures,
      capMaterial,
      spireMaterial,
      tipMaterial,
      crownMaterial,
    ];

    const towers: TowerRecord[] = BUILDINGS.map((spec, index) => {
      const tex = facadeTextures[index % facadeTextures.length];
      const mat = new THREE.MeshStandardMaterial({
        color: spec.accent ? 0xd2fffb : 0x99aeb8,
        map: tex,
        emissive: new THREE.Color(0x1ad4c8),
        emissiveMap: tex,
        emissiveIntensity: spec.accent ? 0.68 : 0.48,
        roughness: 0.55,
        metalness: 0.32,
      });
      disposables.push(mat);

      const group = new THREE.Group();
      group.position.set(spec.x, 0, spec.z);

      const mainHeight = spec.stepped ? spec.h * 0.74 : spec.h;
      const bodyGeo = new THREE.BoxGeometry(spec.w, mainHeight, spec.d);
      const body = new THREE.Mesh(bodyGeo, mat);
      body.position.y = mainHeight / 2;
      body.userData = { index };
      group.add(body);
      disposables.push(bodyGeo);

      if (spec.stepped) {
        const upperH = spec.h * 0.26;
        const upperGeo = new THREE.BoxGeometry(spec.w * 0.72, upperH, spec.d * 0.72);
        const upper = new THREE.Mesh(upperGeo, mat);
        upper.position.y = mainHeight + upperH / 2;
        group.add(upper);
        disposables.push(upperGeo);
      }

      const capW = spec.stepped ? spec.w * 0.72 : spec.w;
      const capD = spec.stepped ? spec.d * 0.72 : spec.d;
      const capGeo = new THREE.BoxGeometry(capW + 0.05, 0.05, capD + 0.05);
      const cap = new THREE.Mesh(capGeo, capMaterial);
      cap.position.y = spec.h + 0.025;
      group.add(cap);
      disposables.push(capGeo);

      if (spec.crown) {
        const crownGeo = new THREE.BoxGeometry(capW + 0.07, 0.025, capD + 0.07);
        const crown = new THREE.Mesh(crownGeo, crownMaterial);
        crown.position.y = spec.h + 0.06;
        group.add(crown);
        disposables.push(crownGeo);
      }

      if (spec.spire) {
        const spireGeo = new THREE.CylinderGeometry(0.012, 0.022, 0.52, 6);
        const mast = new THREE.Mesh(spireGeo, spireMaterial);
        mast.position.y = spec.h + 0.3;
        group.add(mast);

        const tipGeo = new THREE.SphereGeometry(0.042, 10, 10);
        const tip = new THREE.Mesh(tipGeo, tipMaterial);
        tip.position.y = spec.h + 0.57;
        group.add(tip);
        disposables.push(spireGeo, tipGeo);
      }

      if (spec.accent) {
        const edgeGeo = new THREE.EdgesGeometry(
          new THREE.BoxGeometry(spec.w + 0.02, mainHeight + 0.02, spec.d + 0.02),
        );
        const edgeMat = new THREE.LineBasicMaterial({
          color: 0x7ef6ee,
          transparent: true,
          opacity: 0.38,
        });
        const edges = new THREE.LineSegments(edgeGeo, edgeMat);
        edges.position.y = mainHeight / 2;
        group.add(edges);
        disposables.push(edgeGeo, edgeMat);
      }

      group.scale.y = reduce ? 1 : 0.01;
      city.add(group);

      return {
        info: {
          name: spec.name,
          sector: spec.sector,
          heightLabel: `${Math.round(spec.h * 92)}M`,
        },
        group,
        hitMesh: body,
        mat,
        x: spec.x,
        z: spec.z,
        h: spec.h,
        hover: 0,
        surge: 0,
      };
    });

    // Architectural skybridge connecting Signal Spire and Nexus Tower
    const bridgeGeo = new THREE.BoxGeometry(1.15, 0.06, 0.14);
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: 0x182832,
      emissive: 0x1ad4c8,
      emissiveIntensity: 0.45,
    });
    const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
    bridge.position.set(-0.58, 1.72, 0.18);
    bridge.rotation.y = -0.3;
    city.add(bridge);
    disposables.push(bridgeGeo, bridgeMat);

    // Dark obsidian urban base disc
    const discGeo = new THREE.CircleGeometry(7.2, 64);
    const discMat = new THREE.MeshBasicMaterial({
      color: 0x04070b,
      transparent: true,
      opacity: 0.78,
    });
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.002;
    city.add(disc);
    disposables.push(discGeo, discMat);

    // Custom GLSL animated digital grid floor with concentric signal waves
    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPulseOrigin: { value: new THREE.Vector2(0, 0) },
        uPulseProgress: { value: -1 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorld = position;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vWorld;
        uniform float uTime;
        uniform vec2 uPulseOrigin;
        uniform float uPulseProgress;

        void main() {
          vec2 p = vUv - 0.5;
          float dist = length(p);

          // Crisp architectural grid
          vec2 gridUv = vUv * 42.0;
          vec2 g = abs(fract(gridUv) - 0.5);
          float major = smoothstep(0.055, 0.0, min(abs(fract(vUv.x * 14.0) - 0.5), abs(fract(vUv.y * 14.0) - 0.5)));
          float minor = smoothstep(0.04, 0.0, min(g.x, g.y));

          // Travelling data-sweep wave
          float sweep = smoothstep(0.07, 0.0, abs(fract(vUv.y * 1.2 - uTime * 0.065) - 0.5) - 0.43);

          // Interactive shockwave ring
          float shock = 0.0;
          if (uPulseProgress >= 0.0 && uPulseProgress <= 1.0) {
            float ringR = uPulseProgress * 9.0;
            float dOrigin = length(vWorld.xy - uPulseOrigin);
            shock = smoothstep(0.45, 0.0, abs(dOrigin - ringR)) * (1.0 - uPulseProgress);
          }

          float fade = smoothstep(0.5, 0.06, dist);
          vec3 baseCol = vec3(0.10, 0.83, 0.78);
          vec3 hotCol = vec3(0.75, 1.0, 0.98);
          vec3 col = mix(baseCol, hotCol, clamp(shock + major * 0.35, 0.0, 1.0));
          float alpha = (minor * 0.28 + major * 0.38 + sweep * 0.24 + shock * 0.95) * fade;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.001;
    city.add(floor);
    disposables.push(floorGeo, floorMat);

    // Multi-layered orbital light trails around the city
    const orbitGroup = new THREE.Group();
    city.add(orbitGroup);

    const trailConfigs = [
      {
        points: [
          new THREE.Vector3(-4.9, 0.45, 1.8),
          new THREE.Vector3(-2.5, 0.25, 4.6),
          new THREE.Vector3(1.8, 1.25, 4.2),
          new THREE.Vector3(4.9, 2.55, 1.1),
          new THREE.Vector3(4.1, 3.65, -2.0),
          new THREE.Vector3(1.2, 4.05, -3.6),
          new THREE.Vector3(-3.2, 2.6, -3.2),
        ],
        radius: 0.024,
        color: 0x1ad4c8,
        opacity: 0.72,
        speed: 0.065,
      },
      {
        points: [
          new THREE.Vector3(3.8, 0.8, 2.9),
          new THREE.Vector3(0.4, 1.65, 3.9),
          new THREE.Vector3(-3.6, 2.1, 2.2),
          new THREE.Vector3(-4.1, 1.2, -1.9),
          new THREE.Vector3(-0.6, 0.55, -3.9),
          new THREE.Vector3(3.2, 1.1, -2.4),
        ],
        radius: 0.016,
        color: 0x7ef6ee,
        opacity: 0.48,
        speed: -0.048,
      },
    ];

    const packetSprites: Array<{
      curve: THREE.CatmullRomCurve3;
      mesh: THREE.Mesh;
      mesh2: THREE.Mesh;
      speed: number;
    }> = [];

    const packetGeo = new THREE.SphereGeometry(0.068, 12, 12);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xf4fffe });
    disposables.push(packetGeo, packetMat);

    trailConfigs.forEach((cfg) => {
      const curve = new THREE.CatmullRomCurve3(cfg.points, true);
      const tubeGeo = new THREE.TubeGeometry(curve, 110, cfg.radius, 8, true);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      orbitGroup.add(tube);

      const p1 = new THREE.Mesh(packetGeo, packetMat);
      const p2 = new THREE.Mesh(packetGeo, packetMat);
      orbitGroup.add(p1, p2);
      packetSprites.push({ curve, mesh: p1, mesh2: p2, speed: cfg.speed });
      disposables.push(tubeGeo, tubeMat);
    });

    // Soft atmospheric floating particles
    const particleCount = isNarrow() ? 140 : 340;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.0 + Math.random() * 6.4;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.random() * 5.8;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pSprite = createParticleSprite();
    const pMat = new THREE.PointsMaterial({
      color: 0x9ef7f1,
      map: pSprite,
      size: isNarrow() ? 0.14 : 0.11,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pGeo, pMat);
    city.add(points);
    disposables.push(pGeo, pSprite, pMat);

    // Holographic hover marker ring
    const markerGeo = new THREE.RingGeometry(0.56, 0.61, 48);
    const markerMat = new THREE.MeshBasicMaterial({
      color: 0x7ef6ee,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const marker = new THREE.Mesh(markerGeo, markerMat);
    marker.rotation.x = -Math.PI / 2;
    marker.position.y = 0.035;
    city.add(marker);
    disposables.push(markerGeo, markerMat);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(2, 2);
    const parallax = new THREE.Vector2(0, 0);
    const smoothParallax = new THREE.Vector2(0, 0);
    const hitMeshes = towers.map((t) => t.hitMesh);

    let yaw = 0.58;
    let targetYaw = 0.58;
    let dragging = false;
    let lastX = 0;
    let moved = 0;
    let flash = 0;
    let seenPulse = pulseRef.current;
    let hoveredName = "";
    let shockProgress = -1;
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
      city.position.x = w < 860 ? 0 : 1.65;
    }

    function updatePointer(event: PointerEvent) {
      const rect = wrap!.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      parallax.set(nx, ny);
    }

    function pickTower(): TowerRecord | undefined {
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(hitMeshes, false)[0]?.object as THREE.Mesh | undefined;
      return hit ? towers.find((t) => t.hitMesh === hit) : undefined;
    }

    function triggerShockwave(x: number, z: number) {
      floorMat.uniforms.uPulseOrigin.value.set(x, -z);
      shockProgress = 0;
      flash = Math.max(flash, 0.72);
      towers.forEach((tower) => {
        const dist = Math.hypot(tower.x - x, tower.z - z);
        if (dist < 2.6) {
          tower.surge = Math.max(tower.surge, 1 - dist / 2.8);
        }
      });
    }

    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0) return;
      dragging = true;
      moved = 0;
      lastX = event.clientX;
      updatePointer(event);
      wrap!.style.cursor = "grabbing";
    }

    function onPointerMove(event: PointerEvent) {
      updatePointer(event);
      if (!dragging) return;
      const dx = event.clientX - lastX;
      moved += Math.abs(dx);
      lastX = event.clientX;
      targetYaw += dx * 0.0052;
    }

    function onPointerUp() {
      if (dragging && moved < 6) {
        const rec = pickTower();
        if (rec) {
          rec.hover = 1;
          triggerShockwave(rec.x, rec.z);
        }
      }
      dragging = false;
      wrap!.style.cursor = "grab";
    }

    function onDoubleClick() {
      targetYaw = 0.58;
    }

    function onKeyDown(event: KeyboardEvent) {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.key === "ArrowLeft") targetYaw -= 0.18;
      if (event.key === "ArrowRight") targetYaw += 0.18;
    }

    wrap.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    wrap.addEventListener("dblclick", onDoubleClick);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", resize);

    function tick() {
      if (stopped) return;
      frame = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      floorMat.uniforms.uTime.value = t;

      if (pulseRef.current !== seenPulse) {
        seenPulse = pulseRef.current;
        triggerShockwave(0, 0);
        flash = 1;
      }

      if (shockProgress >= 0) {
        shockProgress += 0.016;
        floorMat.uniforms.uPulseProgress.value = shockProgress;
        if (shockProgress > 1) {
          shockProgress = -1;
          floorMat.uniforms.uPulseProgress.value = -1;
        }
      }

      flash = Math.max(0, flash - 0.01);

      if (!reduce && !dragging) {
        targetYaw += 0.00095;
      }
      yaw += (targetYaw - yaw) * 0.06;

      if (yawRef.current.current) {
        yawRef.current.current.textContent = `${Math.round(((yaw % (Math.PI * 2)) * 180) / Math.PI)}°`;
      }

      smoothParallax.x += (parallax.x - smoothParallax.x) * 0.05;
      smoothParallax.y += (parallax.y - smoothParallax.y) * 0.05;

      const narrow = isNarrow();
      const radius = narrow ? 13.8 : 11.4;
      const baseHeight = narrow ? 3.55 : 3.25;
      const bob = reduce ? 0 : Math.sin(t * 0.35) * 0.1;
      const px = reduce || narrow ? 0 : smoothParallax.x * 0.45;
      const py = reduce || narrow ? 0 : smoothParallax.y * 0.28;

      camera.position.set(
        Math.sin(yaw) * radius + px,
        baseHeight + bob + py,
        Math.cos(yaw) * radius,
      );
      camera.lookAt(
        city.position.x + (narrow ? 0 : -0.45 + px * 0.25),
        narrow ? 0.65 : 1.28,
        0,
      );

      if (!dragging) {
        const rec = pickTower();
        const nextName = rec?.info.name ?? "";
        if (nextName !== hoveredName) {
          hoveredName = nextName;
          hoverRef.current(rec ? rec.info : null);
        }
        wrap!.style.cursor = nextName ? "pointer" : "grab";
        towers.forEach((tower) => {
          const goal = tower === rec ? 1 : 0;
          tower.hover += (goal - tower.hover) * 0.14;
        });
        if (rec) {
          marker.position.set(rec.x, 0.04, rec.z);
          markerMat.opacity = 0.85;
          marker.scale.setScalar(1 + Math.sin(t * 4) * 0.06);
        } else {
          markerMat.opacity *= 0.88;
        }
      }

      const phaseBoost =
        phaseRef.current === "reserved" ? 0.58 : phaseRef.current === "listening" ? 0.24 : 0;

      towers.forEach((tower, i) => {
        const grow = reduce ? 1 : Math.min(1, Math.max(0, (t - i * 0.045) / 1.1));
        const eased = 1 - (1 - grow) ** 3;
        tower.group.scale.y = 0.01 + eased * 0.99;

        tower.surge = Math.max(0, tower.surge - 0.02);
        const flicker = reduce ? 0.55 : 0.5 + Math.sin(t * 2.0 + i * 0.7) * 0.06;
        tower.mat.emissiveIntensity =
          flicker + phaseBoost + tower.hover * 1.45 + tower.surge * 1.2 + flash * 1.2;
      });

      if (!reduce) {
        orbitGroup.rotation.y = t * 0.09;
      }
      packetSprites.forEach((item, idx) => {
        const u1 = (((t * item.speed) % 1) + 1) % 1;
        const u2 = (u1 + 0.5) % 1;
        item.mesh.position.copy(item.curve.getPointAt(u1));
        item.mesh2.position.copy(item.curve.getPointAt(u2));
        if (idx === 1) {
          item.mesh.scale.setScalar(0.75);
          item.mesh2.scale.setScalar(0.75);
        }
      });

      const attr = pGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i += 1) {
        let y = attr.getY(i) + (reduce ? 0 : 0.0055 + (i % 5) * 0.0012);
        if (y > 5.8) y = 0;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;

      coreLight.intensity = 11 + Math.sin(t * 1.5) * 2 + flash * 12 + phaseBoost * 6;
      renderer.render(scene, camera);
    }

    resize();
    tick();

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      wrap.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      wrap.removeEventListener("dblclick", onDoubleClick);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", resize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="city-viewport"
      data-gl={glFailed ? "fail" : "ok"}
      aria-hidden="true"
    >
      {glFailed && <div className="city-fallback" />}
    </div>
  );
}
