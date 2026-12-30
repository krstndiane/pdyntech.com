// The moving color field behind the whole site, as one WebGL fragment shader.
//
// A warped noise field is treated as the surface of a liquid and lit like
// satin: folds, shaded undersides, a glossy highlight and a silver rim. Only
// the theme tokens are used: void, accent orange, fg, silver.
// `mask` is a small grid the page fills in where its text is; the field goes
// dark there, so words stay readable while the color moves around them.

const VERTEX = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uTime, uScroll, uPush;
uniform vec2 uPointer;
uniform vec3 uRipple; // x, y (pixels, y up), age in seconds
uniform vec3 uVoid, uAccent, uFg, uSilver;
uniform sampler2D uMask;

vec3 hash(vec3 p){
  p = vec3(dot(p, vec3(127.1,311.7,74.7)), dot(p, vec3(269.5,183.3,246.1)), dot(p, vec3(113.5,271.9,124.6)));
  return fract(sin(p) * 43758.5453) * 2. - 1.;
}
float noise(vec3 p){
  vec3 i = floor(p), f = p - i;
  vec3 u = f*f*f*(f*(f*6.-15.)+10.);
  #define G(o) dot(hash(i+o), f-o)
  return mix(
    mix(mix(G(vec3(0,0,0)),G(vec3(1,0,0)),u.x), mix(G(vec3(0,1,0)),G(vec3(1,1,0)),u.x), u.y),
    mix(mix(G(vec3(0,0,1)),G(vec3(1,0,1)),u.x), mix(G(vec3(0,1,1)),G(vec3(1,1,1)),u.x), u.y), u.z);
}

// The surface of the liquid at p: x = height (0..1), y = a slow second current.
vec2 surface(vec2 p){
  float t = uTime;
  vec2 q = vec2(noise(vec3(p*.95, t)), noise(vec3(p*.95 + 7.3, t + 4.)));
  float f = noise(vec3(p*vec2(1.,.8) + q*1.7, t*.7 + 9.));
  float fold = f*9. + q.x*4. + t*1.5;
  // Fine pleats run along the big folds, like silk pulled tight.
  float pleat = sin(fold*2.7 + q.y*7. + p.x*1.5 - t*2.);
  return vec2(clamp(.52 + .44 * sin(fold) + .085 * pleat, 0., 1.), q.y);
}

void main(){
  vec2 px = gl_FragCoord.xy;
  // Measured against the average side, so phones get the same sized shapes.
  float unit = sqrt(uSize.x * uSize.y);
  vec2 p = px / unit;
  p.y -= uScroll;

  // The pointer presses into the liquid; a click sends one ring through it.
  vec2 d = (px - uPointer) / unit;
  p -= d * exp(-dot(d,d) * 14.) * uPush;
  vec2 r = (px - uRipple.xy) / unit;
  float dist = length(r);
  float ring = exp(-pow((dist - uRipple.z * .9) * 7., 2.)) * exp(-uRipple.z * 2.2);
  p += r / max(dist, .001) * ring * .16;

  // Slope of the surface, so it can catch light like satin.
  const float E = .012;
  vec2 s = surface(p);
  float h = s.x;
  vec2 slope = (vec2(surface(p + vec2(E, 0.)).x, surface(p + vec2(0., E)).x) - h) / E;
  vec3 n = normalize(vec3(-slope * .17, 1.));

  // Body: mostly deep black and ember, orange where the folds rise.
  vec3 ember = mix(uVoid, uAccent, .2);
  vec3 hot = mix(uAccent, uFg, .3);
  vec3 c = mix(uVoid, ember, smoothstep(.08, .4, h));
  c = mix(c, mix(uVoid, uAccent, .66), smoothstep(.34, .85, h));
  c = mix(c, uAccent, smoothstep(.86, 1., h) * .55);

  // Shade the far side of each fold for depth.
  vec3 key = normalize(vec3(.55, .6, .58));
  float lit = dot(n, key);
  c *= .3 + 1.05 * smoothstep(-.05, .8, lit);

  // Warm key light from the upper right, plus one that follows the pointer.
  float gloss = pow(max(dot(n, normalize(key + vec3(0,0,1))), 0.), 38.);
  c = mix(c, hot, gloss * smoothstep(.15, .7, h) * .55);
  vec3 torch = normalize(vec3(-d * 2.2, .5));
  float near = exp(-dot(d,d) * 7.) * min(uPush * 1.8, 1.);
  c = mix(c, hot, pow(max(dot(n, normalize(torch + vec3(0,0,1))), 0.), 26.) * near * (.1 + .45 * h));

  // Cool silver rim along the dark folds, from the upper left.
  float rim = pow(max(dot(n, normalize(vec3(-.75, .45, .5))), 0.), 5.);
  c += uSilver * rim * (1. - smoothstep(.25, .7, h)) * smoothstep(-.35, .3, s.y) * .7;

  // Settle toward the corners.
  vec2 v = px / uSize - .5;
  c *= 1. - dot(v, v) * .55;

  float quiet = texture2D(uMask, px / uSize).r;
  c = mix(c, mix(uVoid, c, .13), smoothstep(0., .72, quiet));

  // Fine noise so the long dark gradients don't band.
  c += (fract(sin(dot(px, vec2(12.9898,78.233))) * 43758.5453) - .5) / 90.;
  gl_FragColor = vec4(c, 1.);
}`;

export type FieldState = {
  time: number;
  scroll: number;
  /** Canvas pixels, y up. */
  pointer: [number, number];
  push: number;
  ripple: [number, number, number];
};

export type Mask = { data: Uint8Array; cols: number; rows: number };

function token(name: string): [number, number, number] {
  let hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1);
  // The CSS build shortens #ffffff to #fff.
  if (hex.length === 3) hex = hex.replace(/./g, "$&$&");
  const n = parseInt(hex, 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Compiles the field, or returns null where WebGL isn't available. */
export function createField(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl || gl.isContextLost()) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the screen.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  for (const [key, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ]) gl.texParameteri(gl.TEXTURE_2D, key, value);

  const at = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform3fv(at("uVoid"), token("--pdyn-void"));
  gl.uniform3fv(at("uAccent"), token("--pdyn-accent"));
  gl.uniform3fv(at("uFg"), token("--pdyn-fg"));
  gl.uniform3fv(at("uSilver"), token("--pdyn-silver"));
  const u = { size: at("uSize"), time: at("uTime"), scroll: at("uScroll"), pointer: at("uPointer"), push: at("uPush"), ripple: at("uRipple") };

  return {
    mask({ data, cols, rows }: Mask) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, cols, rows, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, data);
    },
    draw(s: FieldState) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.size, canvas.width, canvas.height);
      gl.uniform1f(u.time, s.time);
      gl.uniform1f(u.scroll, s.scroll);
      gl.uniform2fv(u.pointer, s.pointer);
      gl.uniform1f(u.push, s.push);
      gl.uniform3fv(u.ripple, s.ripple);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
