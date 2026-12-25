import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { projects } from "../data";
import { reducedMotion } from "../hooks";
import { buildShapes } from "./shapes";

const vertex = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aSeed;
  uniform float uMix, uTime, uSize, uRatio;
  uniform vec2 uPointer;
  uniform float uAspect;
  varying float vSeed;
  varying float vDepth;
  void main() {
    float m = clamp(uMix * 1.45 - aSeed * 0.45, 0.0, 1.0);
    m = m * m * (3.0 - 2.0 * m);
    vec3 p = mix(aFrom, aTo, m);
    float burst = sin(m * 3.14159);
    p += vec3(sin(aSeed * 91.0), cos(aSeed * 57.0), sin(aSeed * 33.0)) * burst * 0.55;
    p += vec3(sin(uTime * 0.7 + aSeed * 40.0), cos(uTime * 0.6 + aSeed * 23.0), sin(uTime * 0.5 + aSeed * 71.0)) * 0.018;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * mv;
    vec2 d = clip.xy / clip.w - uPointer;
    d.x *= uAspect;
    float push = smoothstep(0.28, 0.0, length(d));
    mv.xy += normalize(d + 0.0001) * push * 0.22;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uRatio * (0.55 + fract(aSeed * 13.7) * 0.9 + step(0.985, aSeed) * 2.2) * (8.0 / -mv.z);
    vSeed = aSeed;
    vDepth = smoothstep(-11.0, -5.5, mv.z);
  }
`;

const fragment = /* glsl */ `
  uniform float uOpacity;
  varying float vSeed;
  varying float vDepth;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    vec3 blue = vec3(0.30, 0.52, 1.0);
    vec3 violet = vec3(0.58, 0.40, 1.0);
    vec3 white = vec3(0.90, 0.93, 1.0);
    vec3 c = mix(blue, violet, smoothstep(0.35, 0.75, fract(vSeed * 7.3)));
    c = mix(c, white, step(0.86, vSeed));
    gl_FragColor = vec4(c, a * uOpacity * (0.25 + 0.75 * vDepth));
  }
`;

/** Screens are drawn with rounded corners and a hairline edge, straight from the real captures. */
function screenTexture(src: string | undefined, label: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const x = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const frame = (img?: HTMLImageElement) => {
    x.clearRect(0, 0, 512, 320);
    x.save();
    x.beginPath();
    x.roundRect(2, 2, 508, 316, 14);
    x.clip();
    x.fillStyle = "#0a0e22";
    x.fillRect(0, 0, 512, 320);
    if (img) x.drawImage(img, 0, 0, 512, 320);
    else {
      x.fillStyle = "#cdd6ff";
      x.font = "300 62px Manrope, sans-serif";
      x.textAlign = "center";
      x.fillText(label.toUpperCase(), 256, 182);
    }
    x.restore();
    x.strokeStyle = "rgba(190,200,255,.55)";
    x.lineWidth = 2;
    x.beginPath();
    x.roundRect(2, 2, 508, 316, 14);
    x.stroke();
    tex.needsUpdate = true;
  };
  frame();
  if (src) {
    const img = new Image();
    img.onload = () => frame(img);
    img.src = src;
  }
  return tex;
}

export default function Universe() {
  const mount = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = mount.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    const still = reducedMotion();
    const small = window.innerWidth < 800;
    const ratio = Math.min(window.devicePixelRatio, small ? 1.5 : 1.75);
    renderer.setPixelRatio(ratio);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 8;

    const count = small ? 7000 : 16000;
    const shapes = buildShapes(count);
    const geo = new THREE.BufferGeometry();
    const from = new Float32Array(shapes[0].length);
    const to = new Float32Array(shapes[0]);
    // intro: particles condense from a wide cloud into the core
    for (let i = 0; i < from.length; i++) from[i] = (Math.random() - 0.5) * 16;
    const seeds = new Float32Array(count).map(() => Math.random());
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute("aFrom", new THREE.BufferAttribute(from, 3));
    geo.setAttribute("aTo", new THREE.BufferAttribute(to, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const uniforms = {
      uMix: { value: still ? 1 : 0 },
      uTime: { value: 0 },
      uSize: { value: small ? 2.3 : 2.5 },
      uRatio: { value: ratio },
      uPointer: { value: new THREE.Vector2(9, 9) },
      uAspect: { value: 1 },
      uOpacity: { value: 0.9 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    const body = new THREE.Group();
    body.add(points);
    scene.add(body);

    // distant stars for parallax depth
    const starPos = new Float32Array(900 * 3).map((_, i) => (Math.random() - 0.5) * (i % 3 === 2 ? 16 : 34) - (i % 3 === 2 ? 8 : 0));
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0x8f9bd6, size: 0.035, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    scene.add(stars);

    const worlds = new THREE.Group();
    const planeGeo = new THREE.PlaneGeometry(1.12, 0.7);
    const panels = projects.map((p) => {
      const m = new THREE.Mesh(
        planeGeo,
        new THREE.MeshBasicMaterial({ map: screenTexture(p.image, p.name), transparent: true, depthWrite: false }),
      );
      m.userData.id = p.id;
      m.userData.name = p.name;
      worlds.add(m);
      return m;
    });
    scene.add(worlds);

    let W = 0;
    let H = 0;
    const resize = () => {
      W = host.clientWidth;
      H = host.clientHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      uniforms.uAspect.value = camera.aspect;
    };
    resize();

    const pointer = new THREE.Vector2(9, 9);
    const smooth = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    let hovered: THREE.Object3D | null = null;
    let heroActive = true;
    const pick = (e: PointerEvent | MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!heroActive || !t.closest("[data-hero]") || t.closest("a,button,h1,p")) return null;
      ray.setFromCamera(new THREE.Vector2((e.clientX / W) * 2 - 1, -(e.clientY / H) * 2 + 1), camera);
      return ray.intersectObjects(panels)[0]?.object ?? null;
    };
    const onMove = (e: PointerEvent) => {
      pointer.set((e.clientX / W) * 2 - 1, -(e.clientY / H) * 2 + 1);
      hovered = pick(e);
      document.body.style.cursor = hovered ? "pointer" : "";
      const el = tag.current!;
      el.style.opacity = hovered ? "1" : "0";
      el.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`;
      if (hovered) el.textContent = `${hovered.userData.name} ↓`;
    };
    const onClick = (e: MouseEvent) => {
      const hit = pick(e);
      if (hit) document.getElementById(hit.userData.id)?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
    };

    let sections: HTMLElement[] = [];
    let current = 0;
    let spin = 0;
    let visible = 1;
    let orbit = 0;
    let last = performance.now();
    let raf = 0;
    const pos = new THREE.Vector3(0, 0, 0);
    let scale = 1;

    const morph = (next: number) => {
      // freeze the in-flight positions, then head for the next form
      const u = uniforms.uMix.value;
      for (let i = 0; i < count; i++) {
        let m = Math.min(1, Math.max(0, u * 1.45 - seeds[i] * 0.45));
        m = m * m * (3 - 2 * m);
        for (let k = 0; k < 3; k++) from[i * 3 + k] += (to[i * 3 + k] - from[i * 3 + k]) * m;
      }
      to.set(shapes[next]);
      geo.attributes.aFrom.needsUpdate = true;
      geo.attributes.aTo.needsUpdate = true;
      uniforms.uMix.value = still ? 1 : 0;
      current = next;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!sections.length) sections = Array.from(document.querySelectorAll<HTMLElement>("[data-shape]"));

      const mid = H / 2;
      const active = sections.find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      visible += ((active ? 1 : 0) - visible) * Math.min(1, dt * 6);
      host.style.opacity = visible.toFixed(3);
      if (!active && visible < 0.02) return;

      const mobile = W < 800;
      let heroP = 1;
      if (active) {
        const next = Number(active.dataset.shape);
        if (next !== current) morph(next);
        heroActive = active.hasAttribute("data-hero");
        const r = active.getBoundingClientRect();
        if (heroActive) heroP = Math.min(1, Math.max(0, -r.top / (r.height * 0.6)));

        const halfW = Math.tan(THREE.MathUtils.degToRad(22.5)) * 8 * camera.aspect;
        const tx = mobile ? 0 : Number(active.dataset.x ?? 0) * halfW * 2;
        const ty = mobile ? Number(active.dataset.my ?? 1.1) : Number(active.dataset.y ?? 0);
        const ts = (mobile ? 0.55 : Math.min(1, camera.aspect / 1.6)) * Number(active.dataset.scale ?? 1);
        const k = still ? 1 : Math.min(1, dt * 3);
        pos.x += (tx - pos.x) * k;
        pos.y += (ty - pos.y) * k;
        scale += (ts - scale) * k;
        uniforms.uOpacity.value += (Number(active.dataset.alpha ?? 0.9) * (mobile ? 0.75 : 1) - uniforms.uOpacity.value) * k;
      }

      if (!still) {
        uniforms.uTime.value += dt;
        uniforms.uMix.value = Math.min(1, uniforms.uMix.value + dt / 2.1);
        spin += dt;
        if (!hovered) orbit += dt * 0.07;
      }
      smooth.lerp(pointer.x > 2 ? new THREE.Vector2() : pointer, Math.min(1, dt * 3));
      uniforms.uPointer.value.copy(pointer);

      // forms that read best front-on only sway; the core and galaxy turn freely
      const free = current <= 1 || current === 5;
      body.position.copy(pos);
      body.scale.setScalar(scale);
      body.rotation.y = (free ? spin * 0.09 : Math.sin(spin * 0.35) * 0.45) + smooth.x * 0.2;
      body.rotation.x = (current === 0 ? 0.16 : current === 1 ? 0.55 : current === 4 ? 0.5 : current === 7 ? 0.35 : 0.1) - smooth.y * 0.12;
      stars.rotation.y = smooth.x * 0.025 + spin * 0.004;
      stars.position.y = (window.scrollY * 0.0004) % 3;

      const show = heroActive && current === 0 ? 1 - heroP : 0;
      worlds.visible = show > 0.01;
      panels.forEach((m, i) => {
        const a = orbit + (i / panels.length) * Math.PI * 2;
        const rad = (mobile ? 2.1 : 2.8) * scale * (1 + heroP * 0.9);
        m.position.set(
          pos.x + Math.cos(a) * rad,
          pos.y + Math.sin(a) * rad * (mobile ? 0.55 : 0.42) + (i % 2 ? 0.12 : -0.12),
          Math.sin(a) * 1.7,
        );
        m.rotation.y = -Math.cos(a) * 0.45;
        const s = scale * (m === hovered ? 1.22 : 1);
        m.scale.setScalar(m.scale.x + (s - m.scale.x) * 0.15);
        const depth = (Math.sin(a) + 1) / 2;
        const material = m.material as THREE.MeshBasicMaterial;
        // windows that drift toward the headline recede so the type stays clean
        const clear = mobile ? 1 : THREE.MathUtils.smoothstep(m.position.x, -1.1, 0.9);
        material.opacity = show * (m === hovered ? 1 : (0.28 + depth * 0.68) * (0.12 + clear * 0.88));
        m.renderOrder = depth > 0.5 ? 2 : -1;
      });

      camera.position.x = smooth.x * 0.25;
      camera.position.y = smooth.y * 0.18;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
      panels.forEach((m) => {
        const material = m.material as THREE.MeshBasicMaterial;
        material.map?.dispose();
        material.dispose();
      });
      planeGeo.dispose();
      geo.dispose();
      starGeo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <>
      <div ref={mount} aria-hidden className={`universe ${failed ? "universe-fallback" : ""}`} />
      <div ref={tag} aria-hidden className="world-tag" />
    </>
  );
}
