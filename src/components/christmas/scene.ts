/**
 * Motor de la escena navideña (Canvas 2D, sin dependencias).
 *
 * Dos canvas fijos con pointer-events: none:
 *  - back  (z 40, debajo del header): nieve lejana/media y polvo dorado.
 *  - front (z 55, encima del header): luces, adornos colgantes, nieve cercana,
 *          destellos y ráfagas de luz. Se desvanece cuando hay un modal,
 *          menú o drawer abierto para no tapar nada.
 *
 * Un único requestAnimationFrame. Se pausa con la pestaña oculta.
 */

// scene.ts
import { BURST_EVENT } from "./events";

const TAU = Math.PI * 2;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function canvasOf(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

/* ------------------------------------------------------------------ */
/* Sprites (se dibujan una sola vez)                                  */
/* ------------------------------------------------------------------ */

interface Sprites {
  dot: HTMLCanvasElement;
  soft: HTMLCanvasElement;
  crystal: HTMLCanvasElement;
  glow: HTMLCanvasElement;
  star: HTMLCanvasElement;
  glint: HTMLCanvasElement;
}

function radialSprite(size: number, stops: Array<[number, string]>) {
  const c = canvasOf(size, size);
  const g = c.getContext("2d")!;
  const r = size / 2;
  const gr = g.createRadialGradient(r, r, 0, r, r, r);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return c;
}

function buildSprites(): Sprites {
  // Copo nítido: borde gris-azulado para que se vea también sobre fondo blanco.
  const dot = radialSprite(64, [
    [0, "rgba(255,255,255,1)"],
    [0.5, "rgba(255,255,255,0.95)"],
    [0.78, "rgba(196,210,230,0.5)"],
    [1, "rgba(196,210,230,0)"],
  ]);
  // Copo desenfocado (primer plano, efecto de profundidad de campo).
  const soft = radialSprite(64, [
    [0, "rgba(255,255,255,0.9)"],
    [0.45, "rgba(255,255,255,0.5)"],
    [0.8, "rgba(200,214,232,0.2)"],
    [1, "rgba(200,214,232,0)"],
  ]);
  const glow = radialSprite(64, [
    [0, "rgba(255,246,222,1)"],
    [0.18, "rgba(255,222,150,0.85)"],
    [0.45, "rgba(255,196,96,0.3)"],
    [1, "rgba(255,180,70,0)"],
  ]);
  const glint = radialSprite(32, [
    [0, "rgba(255,255,255,0.95)"],
    [1, "rgba(255,255,255,0)"],
  ]);

  const crystal = canvasOf(96, 96);
  {
    const g = crystal.getContext("2d")!;
    g.translate(48, 48);
    g.lineCap = "round";
    g.strokeStyle = "rgba(255,255,255,0.97)";
    g.shadowColor = "rgba(140,168,205,0.95)";
    g.shadowBlur = 10;
    g.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      g.rotate(TAU / 6);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -36);
      g.moveTo(0, -22);
      g.lineTo(-10, -31);
      g.moveTo(0, -22);
      g.lineTo(10, -31);
      g.moveTo(0, -12);
      g.lineTo(-7, -19);
      g.moveTo(0, -12);
      g.lineTo(7, -19);
      g.stroke();
    }
  }

  const star = canvasOf(64, 64);
  {
    const g = star.getContext("2d")!;
    g.translate(32, 32);
    g.shadowColor = "rgba(232,176,64,0.9)";
    g.shadowBlur = 8;
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 24);
    gr.addColorStop(0, "#fffbe8");
    gr.addColorStop(0.5, "#f4d27a");
    gr.addColorStop(1, "#c99a35");
    g.fillStyle = gr;
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const r = i % 2 === 0 ? 24 : 4.5;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
  }

  return { dot, soft, crystal, glow, star, glint };
}

/* ------------------------------------------------------------------ */
/* Adornos colgantes con péndulo real                                  */
/* ------------------------------------------------------------------ */

type Palette = readonly [string, string, string, string];
const PALETTES: Record<"gold" | "champagne" | "silver" | "red", Palette> = {
  gold: ["#fff6d2", "#e9c668", "#a8791d", "#4f3406"],
  champagne: ["#ffffff", "#f2e2bd", "#c4a877", "#6a5532"],
  silver: ["#ffffff", "#e3e7ec", "#98a0ab", "#444a54"],
  red: ["#ffe3dd", "#c8453a", "#80190f", "#330703"],
};

interface OrnamentSprite {
  c: HTMLCanvasElement;
  w: number;
  h: number;
  cy: number; // centro de la esfera dentro del sprite
}

function buildOrnament(r: number, pal: Palette, dpr: number): OrnamentSprite {
  const capH = r * 0.34;
  const pad = 3;
  const w = Math.ceil(r * 2 + pad * 2);
  const h = Math.ceil(capH + r * 2 + pad * 2);
  const c = canvasOf(w * dpr, h * dpr);
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr);
  const cx = w / 2;
  const cy = pad + capH + r;

  // Esfera metálica
  const base = g.createRadialGradient(cx - r * 0.32, cy - r * 0.38, r * 0.04, cx, cy, r * 1.05);
  base.addColorStop(0, pal[0]);
  base.addColorStop(0.28, pal[1]);
  base.addColorStop(0.75, pal[2]);
  base.addColorStop(1, pal[3]);
  g.fillStyle = base;
  g.beginPath();
  g.arc(cx, cy, r, 0, TAU);
  g.fill();

  g.save();
  g.beginPath();
  g.arc(cx, cy, r, 0, TAU);
  g.clip();
  // Luz de rebote cálida
  const bx = cx + r * 0.45;
  const by = cy + r * 0.55;
  const b = g.createRadialGradient(bx, by, 0, bx, by, r * 0.75);
  b.addColorStop(0, "rgba(255,226,170,0.38)");
  b.addColorStop(1, "rgba(255,226,170,0)");
  g.fillStyle = b;
  g.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Reflejo de ventana de estudio
  g.translate(cx - r * 0.3, cy - r * 0.42);
  g.rotate(-0.55);
  const wnd = g.createLinearGradient(0, -r * 0.13, 0, r * 0.13);
  wnd.addColorStop(0, "rgba(255,255,255,0)");
  wnd.addColorStop(0.5, "rgba(255,255,255,0.55)");
  wnd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = wnd;
  g.beginPath();
  g.ellipse(0, 0, r * 0.5, r * 0.13, 0, 0, TAU);
  g.fill();
  g.restore();

  // Borde sutil
  g.strokeStyle = "rgba(0,0,0,0.22)";
  g.lineWidth = 0.8;
  g.beginPath();
  g.arc(cx, cy, r - 0.4, 0, TAU);
  g.stroke();

  // Casquillo dorado y aro
  const capTop = pad + capH * 0.35;
  const cg = g.createLinearGradient(cx - r * 0.25, 0, cx + r * 0.25, 0);
  cg.addColorStop(0, "#8a6418");
  cg.addColorStop(0.5, "#f6dd8f");
  cg.addColorStop(1, "#8a6418");
  g.fillStyle = cg;
  g.fillRect(cx - r * 0.24, capTop, r * 0.48, cy - r - capTop + 1);
  g.strokeStyle = "#b98a2a";
  g.lineWidth = 1;
  g.beginPath();
  g.arc(cx, pad + r * 0.1, r * 0.1, 0, TAU);
  g.stroke();

  return { c, w, h, cy };
}

interface OrnamentPreset {
  xr: number;
  L: number;
  r: number;
  pal: keyof typeof PALETTES;
}

const ORN_DESKTOP: OrnamentPreset[] = [
  { xr: 0.028, L: 70, r: 17, pal: "gold" },
  { xr: 0.075, L: 118, r: 21, pal: "champagne" },
  { xr: 0.125, L: 86, r: 15, pal: "silver" },
  { xr: 0.875, L: 92, r: 16, pal: "red" },
  { xr: 0.925, L: 124, r: 22, pal: "gold" },
  { xr: 0.972, L: 76, r: 18, pal: "champagne" },
];
const ORN_MOBILE: OrnamentPreset[] = [
  { xr: 0.07, L: 44, r: 11, pal: "gold" },
  { xr: 0.93, L: 58, r: 12, pal: "champagne" },
  { xr: 0.86, L: 38, r: 10, pal: "silver" },
];

class Ornament {
  theta = rand(-0.25, 0.25);
  omega = 0;
  damp = rand(0.28, 0.42);
  nextGust = rand(2, 6);
  sprite: OrnamentSprite;
  ax: number;

  constructor(
    private preset: OrnamentPreset,
    private scale: number,
    w: number,
    dpr: number,
  ) {
    this.r = preset.r * scale;
    this.L = preset.L * scale;
    this.sprite = buildOrnament(this.r, PALETTES[preset.pal], dpr);
    const margin = this.r + 6;
    this.ax = clamp(preset.xr * w, margin, w - margin);
  }
  r: number;
  L: number;

  get leff() {
    return this.L + this.sprite.cy;
  }

  step(dt: number, wind: number) {
    const gL = 900 / this.leff; // g/L con g = 900 px/s²
    const sub = 2;
    const h = dt / sub;
    for (let i = 0; i < sub; i++) {
      const acc = -gL * Math.sin(this.theta) - this.damp * this.omega + wind * 1.5;
      this.omega += acc * h;
      this.theta += this.omega * h;
    }
    this.nextGust -= dt;
    if (this.nextGust < 0) {
      this.omega += rand(-0.5, 0.5);
      this.nextGust = rand(4, 9);
    }
    this.theta = clamp(this.theta, -0.8, 0.8);
  }

  draw(g: CanvasRenderingContext2D, ay: number, glint: HTMLCanvasElement) {
    const s = this.sprite;
    g.save();
    g.translate(this.ax, ay);
    g.rotate(this.theta);
    g.strokeStyle = "rgba(190,160,90,0.85)";
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, this.L);
    g.stroke();
    g.shadowColor = "rgba(0,0,0,0.25)";
    g.shadowBlur = 6;
    g.shadowOffsetY = 3;
    g.drawImage(s.c, -s.w / 2, this.L, s.w, s.h);
    g.shadowColor = "transparent";
    // Brillo que se desplaza al balancearse
    g.translate(0, this.L + s.cy);
    g.rotate(-this.theta * 1.8);
    g.globalAlpha = 0.35 + Math.min(0.45, Math.abs(this.omega) * 0.5);
    g.drawImage(glint, -this.r * 0.62, -this.r * 0.7, this.r * 0.6, this.r * 0.6);
    g.restore();
  }
}

/* ------------------------------------------------------------------ */
/* Nieve                                                               */
/* ------------------------------------------------------------------ */

type SnowKind = "far" | "mid" | "near";

class SnowField {
  x: Float32Array;
  y: Float32Array;
  vy: Float32Array;
  size: Float32Array;
  ph: Float32Array;
  phV: Float32Array;
  sway: Float32Array;
  alpha: Float32Array;
  rot: Float32Array;
  rotV: Float32Array;
  crystal: Uint8Array;
  active: number;

  constructor(
    private kind: SnowKind,
    public max: number,
  ) {
    this.x = new Float32Array(max);
    this.y = new Float32Array(max);
    this.vy = new Float32Array(max);
    this.size = new Float32Array(max);
    this.ph = new Float32Array(max);
    this.phV = new Float32Array(max);
    this.sway = new Float32Array(max);
    this.alpha = new Float32Array(max);
    this.rot = new Float32Array(max);
    this.rotV = new Float32Array(max);
    this.crystal = new Uint8Array(max);
    this.active = max;
  }

  init(w: number, h: number) {
    for (let i = 0; i < this.max; i++) this.spawn(i, w, h, true);
  }

  private spawn(i: number, w: number, h: number, anywhere: boolean) {
    const k = this.kind;
    this.crystal[i] = 0;
    if (k === "far") {
      this.size[i] = rand(0.9, 1.9);
      this.vy[i] = rand(14, 30);
      this.alpha[i] = rand(0.4, 0.7);
      this.sway[i] = rand(3, 9);
    } else if (k === "mid") {
      this.size[i] = rand(2, 3.6);
      this.vy[i] = rand(38, 70);
      this.alpha[i] = rand(0.55, 0.85);
      this.sway[i] = rand(10, 22);
    } else if (Math.random() < 0.3) {
      this.crystal[i] = 1;
      this.size[i] = rand(10, 16);
      this.vy[i] = rand(90, 140);
      this.alpha[i] = rand(0.75, 0.95);
      this.sway[i] = rand(18, 34);
    } else {
      this.size[i] = rand(10, 24);
      this.vy[i] = rand(110, 170);
      this.alpha[i] = rand(0.25, 0.5);
      this.sway[i] = rand(18, 40);
    }
    this.x[i] = rand(-30, w + 30);
    this.y[i] = anywhere ? rand(-20, h) : -rand(10, 60);
    this.ph[i] = rand(0, TAU);
    this.phV[i] = rand(0.6, 1.8);
    this.rot[i] = rand(0, TAU);
    this.rotV[i] = rand(-0.8, 0.8);
  }

  update(dt: number, wind: number, w: number, h: number) {
    const wf = this.kind === "far" ? 0.5 : this.kind === "mid" ? 1 : 1.7;
    const drift = wind * 55 * wf;
    const fall = 1 + Math.abs(wind) * 0.15;
    for (let i = 0; i < this.active; i++) {
      this.ph[i] += this.phV[i] * dt;
      this.x[i] += (drift + Math.cos(this.ph[i]) * this.sway[i]) * dt;
      this.y[i] += this.vy[i] * dt * fall;
      this.rot[i] += this.rotV[i] * dt;
      if (this.y[i] > h + this.size[i] * 2) this.spawn(i, w, h, false);
      else if (this.x[i] > w + 40) this.x[i] = -40;
      else if (this.x[i] < -40) this.x[i] = w + 40;
    }
  }

  draw(g: CanvasRenderingContext2D, sp: Sprites) {
    const near = this.kind === "near";
    const sprite = near ? sp.soft : sp.dot;
    const pad = near ? 1 : 1.7;
    for (let i = 0; i < this.active; i++) {
      const s = this.size[i] * pad;
      g.globalAlpha = this.alpha[i];
      if (this.crystal[i]) {
        g.save();
        g.translate(this.x[i], this.y[i]);
        g.rotate(this.rot[i]);
        g.drawImage(sp.crystal, -s / 2, -s / 2, s, s);
        g.restore();
      } else {
        g.drawImage(sprite, this.x[i] - s / 2, this.y[i] - s / 2, s, s);
      }
    }
    g.globalAlpha = 1;
  }
}

/* ------------------------------------------------------------------ */
/* Efectos pequeños                                                    */
/* ------------------------------------------------------------------ */

interface Dust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  ttl: number;
  size: number;
}
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  grav: number;
  drag: number;
  life: number;
  ttl: number;
  size: number;
}
interface Flash {
  x: number;
  y: number;
  life: number;
  ttl: number;
  maxR: number;
  alpha: number;
}
interface Twinkle {
  x: number;
  y: number;
  life: number;
  ttl: number;
  size: number;
  rot: number;
}
interface Bulb {
  x: number;
  y: number;
  phase: number;
  speed: number;
  base: number;
  color: string;
}

const BULB_COLORS = ["#ffe2a0", "#ffd27a", "#fff0c8", "#ffc56b"];
const WIRE_Y = 2;

function profileFor(w: number, h: number) {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency || 4;
  const mem = nav.deviceMemory || 4;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  let tier = 1;
  if (coarse || cores <= 4 || mem <= 4) tier = 0.6;
  else if (cores >= 8 && mem >= 8) tier = 1.35;
  const mpx = (w * h) / (1920 * 1080);
  return {
    far: clamp(Math.round(700 * mpx * tier), 80, 1500),
    mid: clamp(Math.round(450 * mpx * tier), 50, 900),
    near: clamp(Math.round(24 * mpx * tier), 6, 48),
    dust: w < 768 ? 14 : 36,
  };
}

/* ------------------------------------------------------------------ */
/* Escena                                                              */
/* ------------------------------------------------------------------ */

export class ChristmasScene {
  private bg: CanvasRenderingContext2D;
  private fg: CanvasRenderingContext2D;
  private sprites = buildSprites();
  private dpr = 1;
  private w = 0;
  private h = 0;

  private far!: SnowField;
  private mid!: SnowField;
  private near!: SnowField;
  private dust: Dust[] = [];
  private ornaments: Ornament[] = [];
  private bulbs: Bulb[] = [];
  private swags: Array<{ x0: number; x1: number; sag: number }> = [];
  private sparks: Spark[] = [];
  private flashes: Flash[] = [];
  private twinkles: Twinkle[] = [];

  private anchorY = 80;
  private quality = 1;
  private t = 0;
  private last = 0;
  private raf = 0;
  private running = false;
  private frames = 0;
  private acc = 0;
  private nextTwinkle = 1;
  private nextBurst = 6;
  private frontHidden = false;
  private checkRaf = 0;
  private resizeTimer = 0;

  private ro?: ResizeObserver;
  private mo?: MutationObserver;

  constructor(
    private back: HTMLCanvasElement,
    private front: HTMLCanvasElement,
  ) {
    this.bg = back.getContext("2d")!;
    this.fg = front.getContext("2d")!;
    this.layout(true);

    window.addEventListener("resize", this.onResize);
    document.addEventListener("visibilitychange", this.onVisibility);
    window.addEventListener(BURST_EVENT, this.onBurstEvent as EventListener);

    const header = document.querySelector("header");
    if (header && "ResizeObserver" in window) {
      this.ro = new ResizeObserver(() => this.updateAnchor());
      this.ro.observe(header);
    }
    this.mo = new MutationObserver(this.scheduleOverlayCheck);
    this.mo.observe(document.body, {
      childList: true,
      attributes: true,
      attributeFilter: ["data-scroll-locked", "style"],
    });
    this.mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    this.scheduleOverlayCheck();
  }

  start() {
    if (this.running || document.hidden) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.stop();
    cancelAnimationFrame(this.checkRaf);
    window.clearTimeout(this.resizeTimer);
    window.removeEventListener("resize", this.onResize);
    document.removeEventListener("visibilitychange", this.onVisibility);
    window.removeEventListener(BURST_EVENT, this.onBurstEvent as EventListener);
    this.ro?.disconnect();
    this.mo?.disconnect();
    this.bg.clearRect(0, 0, this.w, this.h);
    this.fg.clearRect(0, 0, this.w, this.h);
  }

  /* ---------------- layout ---------------- */

  private onResize = () => {
    window.clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => this.layout(false), 150);
  };

  private onVisibility = () => {
    if (document.hidden) this.stop();
    else this.start();
  };

  private onBurstEvent = (e: CustomEvent<{ x: number; y: number }>) => {
    const { x, y } = e.detail;
    this.burst(x, y, "gift");
  };

  private layout(force: boolean) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2);
    const big = force || w !== this.w || Math.abs(h - this.h) > 150 || dpr !== this.dpr;
    this.w = w;
    this.h = h;
    this.dpr = dpr;

    for (const [c, g] of [
      [this.back, this.bg],
      [this.front, this.fg],
    ] as const) {
      const cw = Math.round(w * dpr);
      const ch = Math.round(h * dpr);
      if (c.width !== cw || c.height !== ch) {
        c.width = cw;
        c.height = ch;
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    this.updateAnchor();
    if (!big) return;

    const p = profileFor(w, h);
    this.far = new SnowField("far", p.far);
    this.mid = new SnowField("mid", p.mid);
    this.near = new SnowField("near", p.near);
    this.far.init(w, h);
    this.mid.init(w, h);
    this.near.init(w, h);
    this.applyQuality();

    this.dust = Array.from({ length: p.dust }, () => this.newDust(true));

    const small = w < 640;
    const list = small
      ? ORN_MOBILE
      : w < 1024
        ? ORN_DESKTOP.filter((_, i) => [0, 1, 4, 5].includes(i))
        : ORN_DESKTOP;
    const scale = small ? 1 : w < 1024 ? 0.85 : 1;
    this.ornaments = list.map((o) => new Ornament(o, scale, w, dpr));

    this.buildLights();
  }

  private updateAnchor() {
    const header = document.querySelector("header");
    this.anchorY = header ? header.getBoundingClientRect().bottom : 80;
  }

  private applyQuality() {
    this.far.active = Math.round(this.far.max * this.quality);
    this.mid.active = Math.round(this.mid.max * this.quality);
    this.near.active = Math.max(4, Math.round(this.near.max * this.quality));
  }

  private buildLights() {
    const w = this.w;
    const sw = w < 640 ? 110 : w < 1100 ? 160 : 210;
    const spacing = w < 640 ? 36 : 46;
    this.swags = [];
    this.bulbs = [];
    for (let x0 = -10; x0 < w + 10; x0 += sw) {
      const x1 = x0 + sw;
      const sag = sw * 0.07;
      this.swags.push({ x0, x1, sag });
      const n = Math.max(2, Math.round(sw / spacing));
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n;
        const cx = (x0 + x1) / 2;
        const cy = WIRE_Y + 2 * sag;
        const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const y = (1 - t) * (1 - t) * WIRE_Y + 2 * (1 - t) * t * cy + t * t * WIRE_Y;
        this.bulbs.push({
          x,
          y: y + 3,
          phase: rand(0, TAU),
          speed: rand(0.9, 2.4),
          base: rand(0.6, 1),
          color: BULB_COLORS[Math.floor(Math.random() * BULB_COLORS.length)],
        });
      }
    }
  }

  /* ---------------- overlays (modales, menús) ---------------- */

private scheduleOverlayCheck = () => {
  if (this.checkRaf) return;

  this.checkRaf = requestAnimationFrame(() => {
    this.checkRaf = 0;

    const activeOverlay = document.querySelector(
      '[data-scroll-locked], [role="dialog"], [role="alertdialog"]'
    );

    const bodyLocked =
      document.body.style.overflow === "hidden" ||
      document.documentElement.style.overflow === "hidden";

    const hide = Boolean(activeOverlay) || bodyLocked;

    this.frontHidden = hide;

    this.front.classList.toggle(
      "xmas-canvas--hidden",
      hide
    );
  });
};

  /* ---------------- efectos ---------------- */

  private newDust(anywhere: boolean): Dust {
    return {
      x: rand(0, this.w),
      y: anywhere ? rand(0, this.h) : rand(0, this.h),
      vx: rand(-6, 6),
      vy: rand(-8, 4),
      life: anywhere ? rand(0, 6) : 0,
      ttl: rand(5, 10),
      size: rand(6, 14),
    };
  }

  private burst(x: number, y: number, kind: "soft" | "gift") {
    const gift = kind === "gift";
    this.flashes.push({
      x,
      y,
      life: 0,
      ttl: gift ? 1.3 : 1.4,
      maxR: gift ? 260 : 120,
      alpha: gift ? 0.55 : 0.3,
    });
    const n = gift ? 80 : 14;
    for (let i = 0; i < n && this.sparks.length < 260; i++) {
      const a = gift ? rand(-Math.PI * 0.97, -Math.PI * 0.03) : rand(0, TAU);
      const sp = gift ? rand(120, 520) : rand(30, 110);
      this.sparks.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        grav: gift ? 380 : 0,
        drag: gift ? 1.8 : 1.6,
        life: 0,
        ttl: gift ? rand(1.1, 2.2) : rand(0.9, 1.6),
        size: gift ? rand(6, 14) : rand(5, 9),
      });
    }
  }

  private windAt(t: number) {
    return (
      0.2 +
      0.55 * Math.sin(t * 0.31) +
      0.3 * Math.sin(t * 0.83 + 1.7) +
      0.15 * Math.sin(t * 2.1 + 4)
    );
  }

  /* ---------------- bucle ---------------- */

  private frame = (now: number) => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.frame);
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (dt > 0.1) dt = 0.016;
    dt = Math.min(dt, 0.05);
    this.t += dt;

    // Calidad adaptativa: si baja de ~45 fps medios, reduce partículas.
    this.acc += dt;
    if (++this.frames >= 90) {
      const avg = this.acc / this.frames;
      this.frames = 0;
      this.acc = 0;
      if (avg > 0.022 && this.quality > 0.35) {
        this.quality = Math.max(0.35, this.quality * 0.78);
        this.applyQuality();
      }
    }

    const { w, h } = this;
    const wind = this.windAt(this.t);

    this.far.update(dt, wind, w, h);
    this.mid.update(dt, wind, w, h);
    this.near.update(dt, wind, w, h);
    this.updateDust(dt);
    for (const o of this.ornaments) o.step(dt, wind);
    this.updateFx(dt);

    // Capa trasera
    const b = this.bg;
    b.clearRect(0, 0, w, h);
    this.far.draw(b, this.sprites);
    this.mid.draw(b, this.sprites);
    this.drawDust(b);

    // Capa delantera
    const f = this.fg;
    f.clearRect(0, 0, w, h);
    if (this.frontHidden) return;
    this.near.draw(f, this.sprites);
    this.drawLights(f);
    for (const o of this.ornaments) o.draw(f, this.anchorY, this.sprites.glint);
    this.drawFx(f);
  };

  private updateDust(dt: number) {
    for (let i = 0; i < this.dust.length; i++) {
      const d = this.dust[i];
      d.life += dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.life > d.ttl) this.dust[i] = this.newDust(false);
    }
  }

  private drawDust(g: CanvasRenderingContext2D) {
    for (const d of this.dust) {
      const a = Math.pow(Math.sin((Math.PI * d.life) / d.ttl), 1.5) * 0.6;
      if (a <= 0.01) continue;
      g.globalAlpha = a;
      g.drawImage(this.sprites.glow, d.x - d.size / 2, d.y - d.size / 2, d.size, d.size);
    }
    g.globalAlpha = 1;
  }

  private updateFx(dt: number) {
    // Destellos
    if (this.t > this.nextTwinkle && this.twinkles.length < (this.w < 768 ? 6 : 14)) {
      this.twinkles.push({
        x: rand(0, this.w),
        y: rand(this.h * 0.08, this.h * 0.75),
        life: 0,
        ttl: rand(0.9, 1.7),
        size: rand(9, 17),
        rot: rand(-0.4, 0.4),
      });
      this.nextTwinkle = this.t + rand(0.35, 0.9) / this.quality;
    }
    for (let i = this.twinkles.length - 1; i >= 0; i--) {
      this.twinkles[i].life += dt;
      if (this.twinkles[i].life > this.twinkles[i].ttl) this.twinkles.splice(i, 1);
    }

    // Ráfagas de luz ocasionales
    if (this.t > this.nextBurst) {
      this.burst(rand(this.w * 0.1, this.w * 0.9), rand(this.h * 0.12, this.h * 0.4), "soft");
      this.nextBurst = this.t + rand(8, 15);
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life += dt;
      if (s.life > s.ttl) {
        this.sparks.splice(i, 1);
        continue;
      }
      const k = Math.exp(-s.drag * dt);
      s.vx *= k;
      s.vy = s.vy * k + s.grav * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
    }
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      this.flashes[i].life += dt;
      if (this.flashes[i].life > this.flashes[i].ttl) this.flashes.splice(i, 1);
    }
  }

  private drawFx(g: CanvasRenderingContext2D) {
    const star = this.sprites.star;

    for (const fl of this.flashes) {
      const p = fl.life / fl.ttl;
      const r = fl.maxR * (1 - Math.pow(1 - p, 3));
      const a = fl.alpha * Math.pow(1 - p, 1.5);
      if (r < 1) continue;
      const gr = g.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, r);
      gr.addColorStop(0, `rgba(255,244,214,${a})`);
      gr.addColorStop(0.4, `rgba(255,214,130,${a * 0.55})`);
      gr.addColorStop(1, "rgba(255,200,100,0)");
      g.fillStyle = gr;
      g.fillRect(fl.x - r, fl.y - r, r * 2, r * 2);
    }

    for (const tw of this.twinkles) {
      const p = tw.life / tw.ttl;
      const s = tw.size * Math.sin(Math.PI * p);
      if (s < 0.5) continue;
      g.save();
      g.globalAlpha = Math.sin(Math.PI * p) * 0.9;
      g.translate(tw.x, tw.y);
      g.rotate(tw.rot + p * 0.8);
      g.drawImage(star, -s / 2, -s / 2, s, s);
      g.restore();
    }

    for (const s of this.sparks) {
      const p = s.life / s.ttl;
      const sz = s.size * (1 - p * 0.4) * (0.75 + 0.25 * Math.sin(s.life * 14 + s.x));
      g.globalAlpha = Math.pow(1 - p, 1.2);
      g.drawImage(star, s.x - sz / 2, s.y - sz / 2, sz, sz);
    }
    g.globalAlpha = 1;
  }

  private drawLights(g: CanvasRenderingContext2D) {
    g.save();
    g.lineWidth = 1.2;
    g.lineCap = "round";
    g.strokeStyle = "rgba(96,72,28,0.75)";
    g.beginPath();
    for (const s of this.swags) {
      g.moveTo(s.x0, WIRE_Y);
      g.quadraticCurveTo((s.x0 + s.x1) / 2, WIRE_Y + 2 * s.sag, s.x1, WIRE_Y);
    }
    g.stroke();

    for (const b of this.bulbs) {
      const tw =
        (0.72 + 0.28 * Math.sin(this.t * b.speed + b.phase)) *
        (0.9 + 0.1 * Math.sin(this.t * b.speed * 3.7 + b.phase * 2));
      const lum = b.base * tw;
      const gs = 26 * (0.85 + 0.3 * lum);
      g.globalAlpha = lum * 0.45;
      g.drawImage(this.sprites.glow, b.x - gs / 2, b.y + 2 - gs / 2, gs, gs);
      g.globalAlpha = 0.55 + 0.45 * lum;
      g.fillStyle = "rgba(90,66,24,0.9)";
      g.fillRect(b.x - 1, b.y - 3, 2, 2.5);
      g.fillStyle = b.color;
      g.beginPath();
      g.ellipse(b.x, b.y + 2, 2.2, 3.2, 0, 0, TAU);
      g.fill();
    }
    g.restore();
  }
}