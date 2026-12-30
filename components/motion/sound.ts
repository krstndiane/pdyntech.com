// The site's sounds, synthesized with Web Audio (no files to download).
//
// - tick: hovering a link or button. tap: pressing one.
// - sweep: moving to another section or page.
// - rise: three notes that dip, then climb, like the PDYN arrow. Plays when
//   sound is switched on.
// - flow: a soft whoosh while you scroll, stronger the faster you go.
//
// Only actions make sound: no music, and silence when nothing moves.
//
// Browsers only allow audio after a click, tap or key press. We still try on
// load, since some allow it right away for a returning visitor; otherwise the
// first press starts it. The choice is remembered in localStorage.

const KEY = "pdyn-sound";
const LEVEL = 0.5;

type Engine = { ctx: AudioContext; out: GainNode; noise: AudioBuffer; flow: GainNode; tone: BiquadFilterNode };

let engine: Engine | null = null;
let enabled: boolean | null = null;
const listeners = new Set<() => void>();

export function soundOn(): boolean {
  if (enabled === null) {
    try {
      enabled = localStorage.getItem(KEY) !== "off";
    } catch {
      enabled = true;
    }
  }
  return enabled;
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Call from a click or key press: that's what lets the browser start audio. */
function wake(): Engine | null {
  if (!soundOn() || typeof AudioContext === "undefined") return null;
  if (!engine || engine.ctx.state === "closed") {
    const ctx = new AudioContext({ latencyHint: "interactive" });
    const out = ctx.createGain();
    out.gain.value = LEVEL;
    const limiter = ctx.createDynamicsCompressor();
    out.connect(limiter).connect(ctx.destination);

    const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

    const air = ctx.createBufferSource();
    air.buffer = noise;
    air.loop = true;
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 180;
    tone.Q.value = 0.3;
    const flow = ctx.createGain();
    flow.gain.value = 0;
    air.connect(tone).connect(flow).connect(out);
    air.start();
    engine = { ctx, out, noise, flow, tone };
  }
  if (engine.ctx.state !== "running") engine.ctx.resume().catch(() => {});
  return engine;
}

function ready() {
  return soundOn() && engine?.ctx.state === "running" ? engine : null;
}

function note(e: Engine, from: number, to: number, at: number, length: number, level: number, type: OscillatorType = "sine", to_: AudioNode = e.out) {
  const t = e.ctx.currentTime + at;
  const osc = e.ctx.createOscillator();
  const gain = e.ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + length);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(level, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(to_);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

let step = 0;
const SCALE = [523.25, 587.33, 659.25, 783.99, 880];

export function tick() {
  const e = ready();
  if (!e) return;
  // Walk the scale up and back, so running along the nav sounds like a phrase.
  const n = step++ % (SCALE.length * 2 - 2);
  const f = SCALE[n < SCALE.length ? n : SCALE.length * 2 - 2 - n];
  note(e, f / 2, f / 2, 0, 0.16, 0.035);
}

export function tap() {
  const e = wake();
  if (!e) return;
  note(e, 260, 150, 0, 0.2, 0.11);
}

export function sweep() {
  const e = wake();
  if (!e) return;
  const t = e.ctx.currentTime;
  const source = e.ctx.createBufferSource();
  source.buffer = e.noise;
  const band = e.ctx.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.7;
  band.frequency.setValueAtTime(180, t);
  band.frequency.exponentialRampToValueAtTime(620, t + 0.45);
  band.frequency.exponentialRampToValueAtTime(240, t + 1);
  const gain = e.ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.06, t + 0.4);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
  source.connect(band).connect(gain).connect(e.out);
  source.start(t, Math.random() * 1.8, 1.1);
}

function rise() {
  const e = wake();
  if (!e) return;
  note(e, 392, 392, 0, 0.3, 0.05);
  note(e, 293.66, 293.66, 0.11, 0.32, 0.055);
  note(e, 587.33, 587.33, 0.23, 0.8, 0.055);
}

/**
 * The intro's arrow, scored to its CSS timeline (intro-screen.module.css):
 * falls from 50ms, hits the dip at 601ms, launches and arrives by ~1.3s.
 * `elapsed` is how far into that timeline we are, in ms.
 *
 * Browsers that block audio before a first click or key press stay silent:
 * anything already past by the time audio is allowed is dropped, never
 * played late.
 */
export function arrowSound(elapsed: () => number) {
  const e = wake();
  let bus: GainNode | null = null;
  let stopped = false;

  /** Seconds from now until a point on the timeline, or null if it has passed. */
  const until = (ms: number) => {
    const s = (ms - elapsed()) / 1000;
    return s < -0.12 ? null : Math.max(0, s);
  };

  function output(engine: Engine) {
    if (!bus) {
      bus = engine.ctx.createGain();
      bus.connect(engine.out);
    }
    return bus;
  }

  /** A swell of filtered noise gliding from one pitch to another. */
  function air(engine: Engine, at: number, length: number, from: number, to: number, level: number) {
    const t = engine.ctx.currentTime + at;
    const source = engine.ctx.createBufferSource();
    source.buffer = engine.noise;
    const band = engine.ctx.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.8;
    band.frequency.setValueAtTime(from, t);
    band.frequency.exponentialRampToValueAtTime(to, t + length);
    const gain = engine.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(level, t + length * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    source.connect(band).connect(gain).connect(output(engine));
    source.start(t, 0, length);
  }

  function play() {
    if (!e || stopped) return;
    const out = output(e);
    const fall = until(50);
    if (fall !== null) {
      air(e, fall, 0.55, 700, 180, 0.07);
      note(e, 294, 147, fall, 0.55, 0.035, "sine", out);
    }
    const dip = until(601);
    if (dip !== null) {
      note(e, 130, 65, dip, 0.3, 0.16, "sine", out);
      air(e, dip, 0.8, 220, 1500, 0.09);
      note(e, 147, 587, dip, 0.6, 0.045, "sine", out);
    }
    const arrive = until(1180);
    if (arrive !== null) {
      note(e, 587.33, 587.33, arrive, 1.1, 0.06, "sine", out);
      note(e, 880, 880, arrive + 0.08, 1.1, 0.035, "sine", out);
    }
  }

  if (e?.ctx.state === "running") play();
  else e?.ctx.resume().then(play, () => {});

  return {
    /** The logo tile closing around the arrow, `ms` from now. */
    snap(ms: number) {
      const engine = ready();
      if (!engine || stopped) return;
      note(engine, 392, 294, ms / 1000, 0.18, 0.07, "sine", output(engine));
    },
    stop() {
      stopped = true;
      if (bus && e) bus.gain.setTargetAtTime(0, e.ctx.currentTime, 0.05);
    },
  };
}

let flowing = 0;
/** 0 = still, 1 = rushing. Called every frame by the background. */
export function setFlow(energy: number) {
  const next = energy < 0.03 ? 0 : energy;
  if (!engine || (next === 0 ? flowing === 0 : Math.abs(next - flowing) < 0.01)) return;
  flowing = next;
  const t = engine.ctx.currentTime;
  engine.flow.gain.setTargetAtTime(next * 0.26, t, 0.22);
  engine.tone.frequency.setTargetAtTime(180 + next * 260, t, 0.3);
}

export function setSound(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  if (engine) engine.out.gain.setTargetAtTime(on ? LEVEL : 0, engine.ctx.currentTime, 0.03);
  if (on) rise();
  for (const listener of listeners) listener();
}

const CONTROL = "a[href], button, summary";

/** Listens for the whole page, so components don't each wire up sounds. */
export function listenForSounds() {
  let hovered: Element | null = null;

  function onOver(e: PointerEvent) {
    if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
    const control = e.target.closest(CONTROL);
    if (control && control !== hovered) tick();
    hovered = control;
  }

  function onClick(e: MouseEvent) {
    const control = e.target instanceof Element ? e.target.closest(CONTROL) : null;
    if (control?.hasAttribute("data-sound-toggle")) return;
    if (!control) {
      wake();
      return;
    }
    tap();
    if (control instanceof HTMLAnchorElement && control.origin === location.origin && !control.target) sweep();
  }

  // Fade out in a hidden tab and back in on return. Not ctx.suspend(): if it
  // races a resume(), Chrome can report "running" with the clock frozen.
  function onVisibility() {
    if (!engine) return;
    const level = document.hidden || !soundOn() ? 0 : LEVEL;
    engine.out.gain.setTargetAtTime(level, engine.ctx.currentTime, 0.15);
    if (level) wake();
  }

  // Phones, calls and headphones can stop audio at any time. If the clock isn't
  // moving, resume it; if that doesn't help, start over with a new engine.
  let clock = -1;
  let stalls = 0;
  const watchdog = window.setInterval(() => {
    if (!engine || document.hidden || !soundOn() || navigator.userActivation?.hasBeenActive === false) return;
    const now = engine.ctx.currentTime;
    stalls = now === clock ? stalls + 1 : 0;
    clock = now;
    if (stalls === 1) wake();
    if (stalls >= 2) {
      engine.ctx.close().catch(() => {});
      engine = null;
      stalls = 0;
      wake();
    }
  }, 1000);

  // Any press restarts audio the browser or the phone has paused.
  const onPress = () => void wake();
  const presses = ["pointerdown", "pointerup", "touchend", "keydown"] as const;
  wake();
  document.addEventListener("pointerover", onOver, { passive: true });
  document.addEventListener("click", onClick, true);
  for (const type of presses) document.addEventListener(type, onPress, { capture: true, passive: true });
  window.addEventListener("pageshow", onVisibility);
  window.addEventListener("focus", onVisibility);
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    document.removeEventListener("pointerover", onOver);
    document.removeEventListener("click", onClick, true);
    for (const type of presses) document.removeEventListener(type, onPress, true);
    window.removeEventListener("pageshow", onVisibility);
    window.removeEventListener("focus", onVisibility);
    window.clearInterval(watchdog);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
