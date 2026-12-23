// 3D particle figure (plain WebGL, no libraries).
// Five organic forms share one particle set: 0 double helix, 1 cells, 2 data landscapes, 3 cell map, 4 diverging streams.
function createField(canvas, count) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;

  const VERT = `
  precision highp float;
  attribute vec4 a; attribute vec4 b; attribute vec4 s;
  uniform float kA, kB, mixT, time, aspect, px, expo;
  uniform vec4 offA, offB; uniform vec2 look;
  varying vec3 vCol; varying float vA;
  mat2 rot(float t) { float c = cos(t), n = sin(t); return mat2(c, -n, n, c); }
  vec3 form(float k, vec3 p) {
    float t = time;
    if (k < .5) {
      p.yz = rot(t * .22) * p.yz;
      p.y += sin(p.x * .42 + t * .18) * .22; p.z += cos(p.x * .33 - t * .13) * .3;
      p.xy = rot(-.2) * p.xy; p.xz = rot(.66) * p.xz;
    } else if (k < 1.5) {
      p += .035 * sin(t * .5 + s.xyz * 6.28 + p.yzx * 2.);
      p.y += .06 * sin(t * .4 + p.x * 1.7);
      p.xz = rot(t * .07) * p.xz; p.yz = rot(.18) * p.yz;
    } else if (k < 2.5) {
      float w = p.y * 2.3;
      p.y += .1 * sin(p.x * 1.7 + p.z * 1.1 + t * .55 + w) + .06 * sin(p.x * 3.1 - p.z * 2.3 - t * .4 + w * 2.);
      p.xz = rot(.5 + .12 * sin(t * .12)) * p.xz; p.yz = rot(-.4) * p.yz;
    } else if (k < 3.5) {
      p += .03 * sin(t * .45 + s.xyz * 6.28);
      p.xz = rot(t * .09 + .3) * p.xz; p.yz = rot(-.24) * p.yz;
    } else {
      p.y += .07 * sin(p.x * 1.6 - t * .6 + p.z); p.z += .09 * cos(p.x * 1.3 - t * .45);
      p.xz = rot(.42 + .08 * sin(t * .15)) * p.xz; p.yz = rot(-.16) * p.yz;
    }
    return p;
  }
  vec3 ramp(float t) {
    vec3 c = mix(vec3(.03, .10, .55), vec3(.05, .36, 1.), smoothstep(0., .3, t));
    c = mix(c, vec3(.20, .78, 1.), smoothstep(.3, .6, t));
    c = mix(c, vec3(.82, .95, 1.), smoothstep(.6, .85, t));
    return mix(c, vec3(.42, .36, 1.), smoothstep(.9, 1., t));
  }
  float rim(float k, float w) {
    float id = floor(w);
    if (k < .5 || k > 1.5 || id < 1.) return 1.;
    id -= 1.; float ring = floor(id / 48.), th = (mod(id, 48.) + .5) / 48. * 6.2832, z = (ring + .5) / 24. * 2. - 1., q = sqrt(1. - z * z);
    vec3 n = vec3(q * cos(th), z, q * sin(th));
    n.xz = rot(time * .07) * n.xz; n.yz = rot(.18) * n.yz;
    float edge = 1. - abs(n.z);
    return .16 + 2.5 * edge * edge * edge;
  }
  void main() {
    float lag = s.x * .42, e = smoothstep(lag, lag + .58, mixT);
    vec3 A = form(kA, a.xyz) * offA.w + offA.xyz, B = form(kB, b.xyz) * offB.w + offB.xyz;
    vec3 p = mix(A, B, e);
    float mid = 4. * e * (1. - e);
    vec3 q = p * 1.25 + s.yzx * .9;
    p += mid * .34 * vec3(sin(q.y * 2.1 + time * .3) + cos(q.z * 1.7), sin(q.z * 1.9 + 1.) + cos(q.x * 2.3 + time * .2), sin(q.x * 1.6 + 2.) + cos(q.y * 2.));
    p.xz = rot(look.x) * p.xz; p.yz = rot(look.y) * p.yz;
    float depth = 7. - p.z;
    float blur = abs(depth - 6.7); blur = max(0., blur - .5);
    float size = (.9 + 1.5 * s.y * s.y * s.y) * px * 7. / depth;
    float wide = size + blur * blur * 1.5 * px + blur * .9 * px;
    float drawn = clamp(wide, 1.5, 46. * px);
    gl_PointSize = drawn * 2.;
    float tone = mix(fract(a.w), fract(b.w), e);
    vec3 c = ramp(clamp(tone, 0., 1.));
    float far = smoothstep(6.2, 10.5, depth);
    c = mix(c, vec3(.02, .07, .34), far * .8);
    float flow = .72 + .5 * smoothstep(.55, 1., sin(s.z * 6.28 + p.x * 1.4 - time * .9));
    float spark = s.w > .985 ? 3.2 : 1.;
    vCol = c * flow * spark * mix(rim(kA, a.w), rim(kB, b.w), e);
    vA = expo * (size * size) / (drawn * drawn) * (1. - far * .55) * smoothstep(.6, 2.2, depth);
    gl_Position = vec4(p.x * 3.08 / aspect, p.y * 3.08, 0., depth);
    if (depth < .6) gl_Position = vec4(2., 2., 2., 1.);
  }`;
  const FRAG = `
  precision mediump float;
  varying vec3 vCol; varying float vA;
  void main() {
    float d = length(gl_PointCoord - .5) * 2.;
    float g = exp(-d * d * 5.) - .0067;
    if (g <= 0.) discard;
    gl_FragColor = vec4(vCol * vA * g, 1.);
  }`;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(sh)); return null; }
    gl.attachShader(prog, sh);
  }
  ["a", "b", "s"].forEach((n, i) => gl.bindAttribLocation(prog, i, n));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const U = {};
  for (const n of ["kA", "kB", "mixT", "time", "aspect", "px", "expo", "offA", "offB", "look"]) U[n] = gl.getUniformLocation(prog, n);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 1);

  // ---- Glow: the scene is drawn to a texture, blurred small, and added back ----
  const QUAD = "attribute vec2 q; varying vec2 uv; void main() { uv = q * .5 + .5; gl_Position = vec4(q, 0., 1.); }";
  const BLUR = `precision mediump float; varying vec2 uv; uniform sampler2D tex; uniform vec2 dir;
  void main() {
    vec3 c = texture2D(tex, uv).rgb * .227;
    c += (texture2D(tex, uv + dir * 1.385).rgb + texture2D(tex, uv - dir * 1.385).rgb) * .316;
    c += (texture2D(tex, uv + dir * 3.231).rgb + texture2D(tex, uv - dir * 3.231).rgb) * .0705;
    gl_FragColor = vec4(c, 1.);
  }`;
  const MIX = `precision highp float; varying vec2 uv; uniform sampler2D tex, near, wide;
  void main() {
    vec3 c = texture2D(tex, uv).rgb + texture2D(near, uv).rgb * .75 + texture2D(wide, uv).rgb * .8;
    c = 1. - exp(-c * 1.25);
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    gl_FragColor = vec4(c + (n - .5) / 255., 1.);
  }`;
  const make = (vs, fs) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(p, sh); }
    gl.bindAttribLocation(p, 0, "q"); gl.linkProgram(p);
    return p;
  };
  const blurP = make(QUAD, BLUR), mixP = make(QUAD, MIX);
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const target = () => ({ tex: gl.createTexture(), fb: gl.createFramebuffer(), w: 0, h: 0 });
  const T = { scene: target(), n1: target(), n2: target(), w1: target(), w2: target() };
  const fit = (t, w, h) => {
    t.w = Math.max(1, Math.round(w)); t.h = Math.max(1, Math.round(h));
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, t.w, t.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
  };
  const into = (t) => { gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.fb : null); gl.viewport(0, 0, t ? t.w : canvas.width, t ? t.h : canvas.height); };
  function pass(src, dst, dx, dy) {
    into(dst); gl.bindTexture(gl.TEXTURE_2D, src.tex);
    gl.uniform2f(gl.getUniformLocation(blurP, "dir"), dx / dst.w, dy / dst.h);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function glow() {
    gl.disable(gl.BLEND);
    gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(blurP); gl.activeTexture(gl.TEXTURE0);
    pass(T.scene, T.n1, 1, 0); pass(T.n1, T.n2, 0, 1); pass(T.n2, T.n1, 1.6, 0); pass(T.n1, T.n2, 0, 1.6);
    pass(T.n2, T.w1, 1, 0); pass(T.w1, T.w2, 0, 1); pass(T.w2, T.w1, 2, 0); pass(T.w1, T.w2, 0, 2); pass(T.w2, T.w1, 3, 0); pass(T.w1, T.w2, 0, 3);
    gl.useProgram(mixP); into(null);
    [["tex", T.scene], ["near", T.n2], ["wide", T.w2]].forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.uniform1i(gl.getUniformLocation(mixP, n), i); });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
    gl.enable(gl.BLEND); gl.useProgram(prog);
  }

  // ---- Forms ----
  let seed = 20261;
  const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const N = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R());
  const pick = (list) => list[Math.floor(R() * list.length)];
  const onSphere = () => { const z = R() * 2 - 1, t = R() * 6.2832, r = Math.sqrt(1 - z * z); return [r * Math.cos(t), z, r * Math.sin(t)]; };
  const TWIST = 1.75, RAD = 0.86;

  function helix() {
    const x = (R() - 0.5) * 15, kind = R();
    if (kind < 0.44) {            // two backbones, dense core with a soft fringe
      const st = R() < 0.5 ? 0 : 2.45, fr = R() < 0.8 ? 0.026 : 0.1, t = x * TWIST + st;
      const r = RAD + N() * fr;
      return [x + N() * fr, Math.cos(t) * r + N() * fr * 0.6, Math.sin(t) * r + N() * fr * 0.6, st ? 0.5 + R() * 0.32 : 0.2 + R() * 0.32];
    }
    if (kind < 0.74) {            // base pairs
      const step = 0.215, bx = Math.round(x / step) * step, t = bx * TWIST, u = R(), th = 0.012 + R() * R() * 0.05;
      const y0 = Math.cos(t) * RAD, z0 = Math.sin(t) * RAD, y1 = Math.cos(t + 2.45) * RAD, z1 = Math.sin(t + 2.45) * RAD;
      const h = Math.abs(Math.sin(bx * 91.7)), gap = Math.abs(u - 0.5) < 0.035 ? 0.09 : 0;
      return [bx + N() * th + gap * N(), y0 + (y1 - y0) * u + N() * th, z0 + (z1 - z0) * u + N() * th, 0.12 + 0.3 * h + (u > 0.5 ? 0.24 : 0) + R() * 0.12];
    }
    if (kind < 0.92) {            // ribbon wisps trailing the backbones
      const st = R() < 0.5 ? 0 : 2.45, lag = R() * R() * 0.9, t = x * TWIST + st - lag, r = RAD + 0.06 + lag * 0.32 * R();
      return [x + N() * 0.05, Math.cos(t) * r, Math.sin(t) * r, 0.05 + R() * 0.28];
    }
    const t = R() * 6.2832, r = 0.3 + Math.abs(N()) * 1.25;
    return [x, Math.cos(t) * r, Math.sin(t) * r, R() * 0.4];
  }

  const cells = [];
  for (let tries = 0; cells.length < 46 && tries < 9000; tries++) {
    const r = 0.15 + Math.pow(R(), 2.4) * 0.5, p = [(R() - 0.5) * 3.9, (R() - 0.5) * 3.1, (R() - 0.5) * 3.2];
    if (Math.hypot(p[0] / 1.95, p[1] / 1.55, p[2] / 1.7) > 1) continue;
    if (cells.every((c) => Math.hypot(p[0] - c.p[0], p[1] - c.p[1], p[2] - c.p[2]) > (r + c.r) * 1.04)) cells.push({ p, r, f: [N(), N(), N()], n: onSphere(), tone: pick([0.24, 0.3, 0.38, 0.46, 0.55, 0.62, 0.7, 0.97]), w: 0 });
  }
  let total = 0;
  cells.forEach((c) => { total += Math.pow(c.r, 1.7); c.w = total; });
  function cell() {
    if (R() < 0.05) { const d = onSphere(), r = 0.6 + R() * 1.8; return [d[0] * r * 1.1, d[1] * r * 0.85, d[2] * r, R() * 0.35]; }
    const w = R() * total, c = cells.find((q) => q.w >= w), d = onSphere(), k = R();
    const wob = 1 + 0.07 * Math.sin(d[0] * 3 + c.f[0] * 3) + 0.06 * Math.sin(d[1] * 4 + c.f[1] * 3) + 0.05 * Math.sin(d[2] * 5 + c.f[2] * 3);
    let r, id = 0, o = [0, 0, 0], tone = c.tone;
    if (k < 0.72) { r = c.r * wob * (1 + N() * 0.008); id = 1 + Math.min(23, Math.floor((d[1] + 1) * 12)) * 48 + Math.floor(((Math.atan2(d[2], d[0]) + 6.28318) % 6.28318) / 6.28319 * 48); }                                     // membrane
    else if (k < 0.9) { r = c.r * 0.4 * (0.72 + 0.28 * Math.cbrt(R())) * (1 + 0.14 * Math.sin(d[0] * 5 + c.f[1] * 4)); o = c.n.map((v) => v * c.r * 0.24); tone = tone > 0.9 ? 0.84 : Math.min(0.78, tone + 0.16); }
    else { r = c.r * Math.cbrt(R()) * 0.92; tone *= 0.6; }                                   // cytoplasm
    return [c.p[0] + d[0] * r + o[0], c.p[1] + d[1] * r + o[1], c.p[2] + d[2] * r + o[2], id + Math.min(0.99, Math.max(0.02, tone + (R() - 0.5) * 0.06))];
  }

  const land = (x, z, l) => 0.24 * Math.sin(x * 1.5 + l * 2.1 + Math.sin(z * 1.2 + l) * 1.1) * Math.cos(z * 1.3 - l) + 0.13 * Math.sin(x * 3.3 - z * 2.1 + l * 4) + 0.3 * Math.exp(-(((x - 0.9 + l * 0.8) / 0.42) ** 2) - ((z + 0.3 - l * 0.35) / 0.5) ** 2) + 0.24 * Math.exp(-(((x + 1.1 - l * 0.5) / 0.36) ** 2) - ((z - 0.5) / 0.4) ** 2);
  function landscape() {
    const l = Math.floor(R() * 3), base = (1 - l) * 1.12;
    if (R() < 0.035) { const x = N() * 0.9, z = N() * 0.6; return [x, (R() - 0.5) * 2.4, z, 0.2 + R() * 0.3]; }
    let x, z;
    do { x = (R() - 0.5) * 4.9; z = (R() - 0.5) * 3.5; } while (Math.pow(Math.abs(x) / 2.45, 2.4) + Math.pow(Math.abs(z) / 1.75, 2.4) > 0.55 + R() * 0.45);
    if (R() < 0.8) { const g = 0.052; z = Math.round(z / g) * g + 0.02 * Math.sin(x * 2.2 + l) + N() * 0.0025; }
    const h = land(x, z, l);
    return [x, base + h + N() * 0.004, z, Math.min(0.88, Math.max(0.04, 0.24 + l * 0.05 + h * 1.15 + R() * 0.06))];
  }

  const blobs = [
    [-1.15, 0.72, 0.1, 0.52, 0.34, 0.42, 0.24, 20], [-0.5, -0.02, 0.55, 0.3, 0.42, 0.32, 0.42, 13], [1.15, 0.78, -0.25, 0.56, 0.3, 0.36, 0.97, 18],
    [1.35, -0.25, 0.4, 0.27, 0.36, 0.3, 0.62, 10], [0.25, -0.75, -0.2, 0.52, 0.32, 0.45, 0.8, 17], [-1.4, -0.85, -0.5, 0.36, 0.26, 0.34, 0.34, 10], [0.15, 0.95, -0.95, 0.28, 0.24, 0.26, 0.52, 7]];
  const links = [[0, 1], [1, 4], [2, 3], [4, 3], [0, 6], [6, 2], [1, 5]];
  const weigh = blobs.flatMap((b, i) => Array(b[7]).fill(i));
  function map() {
    const k = R();
    if (k < 0.2) {
      const [i, j] = pick(links), u = R(), A = blobs[i], B = blobs[j], arc = Math.sin(u * 3.1416), w = 0.012 + 0.05 * Math.pow(Math.abs(u - 0.5) * 2, 3);
      return [A[0] + (B[0] - A[0]) * u + N() * w, A[1] + (B[1] - A[1]) * u + arc * 0.16 * (i % 2 ? 1 : -1) + N() * w, A[2] + (B[2] - A[2]) * u + arc * 0.22 + N() * w, A[6] * (1 - u) + Math.min(B[6], 0.85) * u];
    }
    if (k < 0.23) { const d = onSphere(), r = 0.8 + R() * 1.7; return [d[0] * r * 1.2, d[1] * r * 0.8, d[2] * r, R() * 0.3]; }
    const b = blobs[pick(weigh)], x = N(), y = N() + 0.32 * (x * x - 1), z = N() + 0.3 * x * y, f = 0.26 + 0.66 * Math.pow(R(), 1.5);
    return [b[0] + x * b[3] * f, b[1] + y * b[4] * f, b[2] + z * b[5] * f, b[6] > 0.9 ? 0.93 + R() * 0.07 : b[6] + (R() - 0.5) * 0.14];
  }

  const ends = [[1.18, 0.35, 0.26], [0.42, -0.5, 0.5], [-0.4, 0.45, 0.76], [-1.2, -0.3, 0.98]];
  const fibres = ends.map(() => Array.from({ length: 120 }, () => ({ a: N(), b: N(), p: R() * 6.2832, q: R() })));
  const sm = (v) => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
  function streams() {
    const g = Math.floor(R() * 4), u = Math.pow(R(), 0.85), f = pick(fibres[g]), E = ends[g];
    const x = -2.5 + u * 5, split = sm((u - 0.3) / 0.6), chaos = 1 - sm(u / 0.42);
    const twist = u * 3.4 + g * 1.4, w = 0.05 + 0.13 * chaos + 0.2 * split, t = 0.05 + 0.1 * chaos + 0.035 * split;
    const ca = Math.cos(twist), sa = Math.sin(twist), ya = f.a * w, za = f.b * t;
    const loose = R() < 0.12 ? 0.07 : 0.0045;
    return [x + N() * loose,
      E[0] * split + ya * ca - za * sa + chaos * (0.42 * Math.sin(u * 13 + f.p) + 0.3 * f.b) + N() * loose,
      E[1] * split + ya * sa + za * ca + chaos * (0.42 * Math.cos(u * 11 + f.p * 1.7) + 0.3 * f.a) + N() * loose,
      0.32 * (1 - split) + (E[2] > 0.9 ? 0.93 + 0.07 * f.q : E[2] + (f.q - 0.5) * 0.16) * split];
  }

  const buffer = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
  const makers = [helix, cell, landscape, map, streams], forms = [];
  const form = (i) => {
    if (forms[i]) return forms[i];
    const fn = makers[i];
    const d = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) { const p = fn(); if (p[3] < 1) p[3] = Math.min(0.99, Math.max(0, p[3])); d.set(p, i * 4); }
    return (forms[i] = buffer(d));
  };
  makers.forEach((_, i) => setTimeout(() => form(i), 250 + i * 160));
  const sd = new Float32Array(count * 4);
  for (let i = 0; i < sd.length; i++) sd[i] = R();
  const seeds = buffer(sd);
  const bind = (loc, b) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0); };

  let W = 0, H = 0, dpr = 1, shown = count, slow = 0, last = 0;
  // Exposure per form keeps dense and open shapes equally bright.
  const EXPO = [1.05, 0.95, 0.95, 0.62, 0.85];
  return {
    resize() {
      dpr = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      const w = canvas.width, h = canvas.height;
      fit(T.scene, w, h); fit(T.n1, w / 4, h / 4); fit(T.n2, w / 4, h / 4); fit(T.w1, w / 14, h / 14); fit(T.w2, w / 14, h / 14);
      return [W, H];
    },
    // from, to: form numbers; t: 0..1 between them; place(form) returns [x, y, z, scale].
    draw(from, to, t, seconds, place, look = [0, 0]) {
      const now = performance.now(), gap = now - last; last = now;
      if (gap > 30 && gap < 120 && document.hasFocus()) slow++; else if (slow) slow--;
      if (slow > 60 && shown > count * 0.4) { shown = Math.floor(shown * 0.75); slow = 0; }  // lighter on slow devices
      into(T.scene);
      const A = form(from), B = t > 0 || forms[to] ? form(to) : A;
      bind(0, A); bind(1, B); bind(2, seeds);
      gl.uniform1f(U.kA, from); gl.uniform1f(U.kB, to); gl.uniform1f(U.mixT, t); gl.uniform1f(U.time, seconds);
      gl.uniform1f(U.aspect, W / H); gl.uniform1f(U.px, Math.max(0.62, Math.min(H, W * 1.3) / 900) * dpr);
      gl.uniform1f(U.expo, (EXPO[from] + (EXPO[to] - EXPO[from]) * t) * Math.pow(150000 / shown, 0.8));
      gl.uniform4fv(U.offA, place(from)); gl.uniform4fv(U.offB, place(to)); gl.uniform2fv(U.look, look);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, shown);
      glow();
    }
  };
}
