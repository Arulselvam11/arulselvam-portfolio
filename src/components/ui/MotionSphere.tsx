"use client";

import { useEffect, useRef } from "react";

type MotionSphereProps = {
  /** Size and position the sphere with this class. It stays square. */
  className?: string;
  /** Italic lean of the "A". 0 = upright. */
  slant?: number;
};

const SHELL = 11000; // dots on the sphere surface
const DUST = 2600; // faint halo around it
const LETTER = 10000; // dots forming the "A"

const VERT = `
attribute vec3 aPos;
attribute vec4 aRand;
attribute float aKind;
uniform float uTime, uAngle, uShell, uPitch, uSize, uForce;
uniform vec4 uDrops[5];      // xyz = where it landed, w = seconds since (negative = unused)
uniform vec2 uPointer, uShift;
varying vec3 vColor;
varying float vAlpha;

vec3 rotY(vec3 p, float a) {
  float c = cos(a), s = sin(a);
  return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
}

vec3 rotX(vec3 p, float a) {
  float c = cos(a), s = sin(a);
  return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
}

// rings spreading over the surface from every drop; returns the wave height at p
float ripple(vec3 p) {
  float height = 0.0;
  for (int i = 0; i < 5; i++) {
    float age = uDrops[i].w;
    if (age < 0.0) continue;
    float dist = acos(clamp(dot(normalize(p), uDrops[i].xyz), -1.0, 1.0));
    float behind = age * 1.2 - dist;            // distance behind the leading edge
    float train = smoothstep(-0.12, 0.04, behind) * exp(-max(behind, 0.0) * 2.5);
    height += sin(behind * 28.0) * train * exp(-age * 0.8);
  }
  return height;
}

void main() {
  vec3 p = aPos;
  float alpha;
  float crest = 0.0;             // 1 on top of a water ring

  if (aKind < 0.5) {            // shell
    float wave = sin(p.x * 5.0 + uTime * 1.1) * sin(p.y * 6.0 - uTime * 0.8) * sin(p.z * 4.0 + uTime);
    p *= 1.0 + wave * 0.022 + (aRand.x - 0.5) * 0.008;
    p = rotX(rotY(p, uShell), uPitch);
    float rim = pow(1.0 - min(abs(normalize(p).z), 1.0), 2.4);
    float light = 0.65 + 0.45 * dot(normalize(p.xy + 0.0001), normalize(vec2(-0.7, 0.7)));
    alpha = 0.13 + rim * light * 1.1;
    float h = ripple(p);
    p *= 1.0 + h * 0.08;
    crest = clamp(h * 1.5, 0.0, 1.0);
    alpha = max(alpha + h * 0.5, 0.02) + crest * 0.9;         // bright crests, dark troughs
  } else if (aKind < 1.5) {     // dust
    p = rotX(rotY(p, uShell * (0.5 + aRand.y)), uPitch);
    alpha = (0.08 + 0.35 * aRand.x * aRand.x) * (0.6 + 0.4 * sin(uTime * 2.0 + aRand.z * 40.0));
  } else {                      // letter: spins, or turns to follow the cursor
    p = rotX(rotY(p, uAngle), uPitch);
    p.xy += uShift;
    p.xy += vec2(sin(uTime * 2.0 + aRand.y * 30.0), cos(uTime * 1.7 + aRand.z * 30.0)) * 0.004;
    float h = ripple(vec3(p.xy, sqrt(max(1.0 - dot(p.xy, p.xy), 0.0))));
    p.xy *= 1.0 + h * 0.05;
    alpha = 0.65 + 0.35 * aRand.w + h * 0.4;
  }

  vec2 screen = p.xy / (1.0 - p.z * 0.30) * 0.74;

  // push dots away from the cursor
  vec2 d = screen - uPointer;
  float push = uForce * exp(-dot(d, d) * 45.0) * (aKind > 1.5 ? 0.25 : 1.0);
  screen += normalize(d + 0.0001) * push * (0.04 + aRand.y * 0.07);

  
  // Charcoal portfolio palette: silver, white and slate
  float t = clamp(
    screen.x * 0.68 - screen.y * 0.18 + 0.5 +
    (aRand.z - 0.5) * 0.22,
    0.0,
    1.0
  );

  vec3 silver = vec3(0.72, 0.76, 0.82);
  vec3 white  = vec3(0.96, 0.97, 0.99);
  vec3 slate  = vec3(0.42, 0.47, 0.55);

  vColor = t < 0.5
    ? mix(silver, white, t * 2.0)
    : mix(white, slate, t * 2.0 - 1.0);

  vAlpha = alpha;


  gl_Position = vec4(screen, 0.0, 1.0);
  float particleSize = aKind > 1.5 ? 0.35 : 1.0;

gl_PointSize =
  uSize *
  (0.7 + aRand.w * 0.7) *
  (1.0 + crest * 0.8) *
  particleSize;
}
`;

const FRAG = `
precision mediump float;
uniform float uFade;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = vAlpha * uFade * (1.0 - smoothstep(0.3, 0.5, d));
  gl_FragColor = vec4(vColor * a, a);
}
`;

/* ---------- geometry ---------- */

type Pt = [number, number];

const A_OUTLINE: Pt[] = [
  [-0.95, -1],
  [-0.90, -0.96],
  [-0.86, -0.90],
  [-0.28, 0.88],
  [-0.24, 0.96],
  [-0.16, 1],
  [0, 1.02],
  [0.16, 1],
  [0.24, 0.96],
  [0.28, 0.88],
  [0.86, -0.90],
  [0.90, -0.96],
  [0.95, -1],
  [0.46, -1],
  [0.31, -0.54],
  [-0.31, -0.54],
  [-0.46, -1],
];
const A_HOLE: Pt[] = [[-0.18, -0.16], [0.18, -0.16], [0, 0.42]];

function inside(x: number, y: number, poly: Pt[]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

function buildParticles(slant: number) {
  const total = SHELL + DUST + LETTER;
  const data = new Float32Array(total * 8); // x y z, 4 randoms, kind
  let n = 0;
  const add = (x: number, y: number, z: number, kind: number) => {
    data.set(
      [x, y, z, Math.random(), Math.random(), Math.random(), Math.random(), kind],
      n++ * 8,
    );
  };
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < SHELL; i++) {
    const y = 1 - (2 * (i + 0.5)) / SHELL;
    const r = Math.sqrt(1 - y * y);
    add(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r, 0);
  }

  for (let i = 0; i < DUST; i++) {
    const y = Math.random() * 2 - 1;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(1 - y * y);
    const radius = 1.03 + Math.pow(Math.random(), 1.8) * 0.28;
    add(Math.cos(a) * r * radius, y * radius, Math.sin(a) * r * radius, 1);
  }

  const half = 0.36; // letter half-height, relative to the sphere radius
  for (let placed = 0; placed < LETTER; ) {
    const x = Math.random() * 1.9 - 0.95;
    const y = Math.random() * 2 - 1;
    if (!inside(x, y, A_OUTLINE) || inside(x, y, A_HOLE)) continue;
    add((x + y * slant) * half, y * half, (Math.random() - 0.5) * 0.40, 2);
    placed++;
  }

  return data;
}

/* ---------- component ---------- */

export default function MotionSphere({ className = "", slant = 0.2 }: MotionSphereProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const data = buildParticles(slant);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

    const attribute = (name: string, size: number, offset: number) => {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset * 4);
    };
    attribute("aPos", 3, 0);
    attribute("aRand", 4, 3);
    attribute("aKind", 1, 7);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uTime = u("uTime");
    const uAngle = u("uAngle");
    const uDrops = u("uDrops[0]");
    const uShell = u("uShell");
    const uPitch = u("uPitch");
    const uShift = u("uShift");
    const uSize = u("uSize");
    const uForce = u("uForce");
    const uPointer = u("uPointer");
    const uFade = u("uFade");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPIN = reducedMotion ? 0 : 0.22; // rotation speed, radians per second
    const REACH = 1.05; // how close the cursor must be (1 = edge of the canvas)

    let angle = 0; // turn of the A
    let speed = 0;
    let pitch = 0; // up/down tilt
    let shell = 0; // turn of the sphere
    let near = false;
    let shiftX = 0;
    let shiftY = 0;
    let force = 0;
    let elapsed = 0;
    let nextDrop = 0;
    const pointer = { x: 9, y: 9 };
    const drops = new Float32Array(5 * 4).fill(-1);

    const addDrop = () => {
      let x = pointer.x / 0.74;
      let y = pointer.y / 0.74;
      if (Math.hypot(x, y) > 1.15) return; // tapped outside the sphere
      let z = 0;
      // undo the shader's perspective to find the point on the sphere under the cursor
      for (let i = 0; i < 4; i++) {
        z = Math.sqrt(Math.max(1 - x * x - y * y, 0));
        x = (pointer.x / 0.74) * (1 - z * 0.12);
        y = (pointer.y / 0.74) * (1 - z * 0.12);
      }
      const length = Math.hypot(x, y, z);
      drops.set([x / length, y / length, z / length, 0], nextDrop * 4);
      nextDrop = (nextDrop + 1) % 5;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(1, Math.round(wrap.clientWidth * dpr));
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
      // dot size follows the canvas, so it looks the same on every screen
      gl.uniform1f(uSize, Math.max(1, size / 420));
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);
    resize();

    // watch the whole window, so the sphere reacts as the cursor approaches
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = 1 - ((e.clientY - box.top) / box.height) * 2;
      near = Math.hypot(pointer.x, pointer.y) < REACH;
    };
    const down = (e: PointerEvent) => {
      move(e);
      if (near) addDrop();
    };
    const release = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") near = false;
    };
    const away = () => {
      near = false;
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", away);
    document.documentElement.addEventListener("pointerleave", away);

    let frame = 0;
    let previous = 0;

    const render = (now: number) => {
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0.016;
      previous = now;
      elapsed += dt;

      const follow = near ? 1 : 0;
      const px = near ? Math.max(-1, Math.min(1, pointer.x)) : 0;
      const py = near ? Math.max(-1, Math.min(1, pointer.y)) : 0;
      const ease = Math.min(dt * 6, 1);

      if (near) {
        // stop spinning and turn toward the cursor
        speed += ((px * 0.8 - angle) * 30 - speed * 9) * dt;
      } else {
        // keep spinning, hurrying past the side-on view so the A stays readable
        const target = SPIN * (1 + 3 * Math.sin(angle) ** 2);
        speed += (target - speed) * Math.min(dt * 2.5, 1);
      }
      angle += speed * dt;
      // the A looks the same front and back, so wrap every half turn
      angle = ((((angle + Math.PI / 2) % Math.PI) + Math.PI) % Math.PI) - Math.PI / 2;

      pitch += (-py * 0.5 - pitch) * ease;
      shell += (1 - force) * SPIN * 0.3 * dt + (px * 0.9) * force * dt * 0.6;
      shiftX += (px * 0.09 - shiftX) * ease;
      shiftY += (py * 0.09 - shiftY) * ease;
      for (let i = 3; i < drops.length; i += 4) {
        if (drops[i] >= 0) drops[i] = drops[i] > 3.5 ? -1 : drops[i] + dt;
      }
      force += (follow - force) * Math.min(dt * 8, 1);

      gl.uniform1f(uTime, reducedMotion ? 0 : elapsed);
      gl.uniform1f(uAngle, angle);
      gl.uniform4fv(uDrops, drops);
      gl.uniform1f(uShell, shell);
      gl.uniform1f(uPitch, pitch);
      gl.uniform2f(uShift, shiftX, shiftY);
      gl.uniform1f(uForce, force);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uFade, reducedMotion ? 1 : Math.min(elapsed / 1.2, 1));

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, data.length / 8);
      frame = requestAnimationFrame(render);
    };

    // only animate while the sphere is on screen
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    visibility.observe(wrap);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", away);
      document.documentElement.removeEventListener("pointerleave", away);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [slant]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ width: "100%", maxWidth: "min(640px, 80vh)", aspectRatio: "1 / 1", margin: "0 auto" }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Particle sphere with the letter A"
        style={{ display: "block", width: "100%", height: "100%", cursor: "pointer", touchAction: "pan-y" }}
      />
    </div>
  );
}
