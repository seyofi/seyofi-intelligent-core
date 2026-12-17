// The launch mark as a 3D cloud of points: it assembles on load, turns towards the pointer,
// its corner lifts off, and it breaks apart as the visitor scrolls away. Plain WebGL, no library.
(() => {
  const canvas = document.getElementById('gl');
  const hero = document.getElementById('hero');
  if (!(canvas instanceof HTMLCanvasElement) || !(hero instanceof Element)) {
    document.documentElement.classList.add('no-gl');
    return;
  }
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { document.documentElement.classList.add('no-gl'); return; }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const vertex = `
    attribute vec3 aPos; attribute vec4 aSeed; attribute float aGroup;
    uniform float uT, uIn, uLift, uOut, uAspect, uScale, uSize;
    uniform vec2 uRot, uOffset;
    varying vec3 vColor; varying float vAlpha;
    void main() {
      float d = clamp(uIn * 1.7 - aSeed.w * 0.7, 0.0, 1.0);
      float e = 1.0 - pow(1.0 - d, 3.0);
      vec3 p = aPos;
      bool dust = aGroup > 1.5, corner = aGroup > 0.5 && aGroup < 1.5;
      if (corner) p += vec3(-0.13, 0.13, 0.2) * uLift;
      p += 0.007 * vec3(sin(uT * 1.3 + aSeed.x * 9.0), cos(uT * 1.1 + aSeed.y * 9.0), sin(uT + aSeed.z * 9.0));
      if (!dust) {
        p = mix(aSeed.xyz * vec3(2.6, 1.9, 1.6), p, e);
        p += aSeed.xyz * uOut * uOut * 2.2;
        float cy = cos(uRot.x), sy = sin(uRot.x), cx = cos(uRot.y), sx = sin(uRot.y);
        p = vec3(cy * p.x + sy * p.z, p.y, cy * p.z - sy * p.x);
        p = vec3(p.x, cx * p.y - sx * p.z, cx * p.z + sx * p.y);
      } else {
        p.y = mod(p.y + uT * 0.015 * (0.4 + aSeed.w) + 1.6, 3.2) - 1.6;
      }
      float w = 3.4 - p.z;
      vec2 at = vec2(p.x / uAspect, p.y) * 3.4 / w;
      gl_Position = vec4(dust ? at : at * uScale + uOffset, 0.0, 1.0);
      gl_PointSize = uSize * (dust ? 0.8 : 1.0) * 3.4 / w;
      float tone = smoothstep(-0.9, 1.0, aPos.y + aPos.x * 0.6);
      vec3 body = mix(vec3(0.36, 0.25, 0.98), vec3(0.93, 0.91, 1.0), tone);
      vColor = corner ? mix(vec3(1.0, 0.33, 0.22), vec3(1.0, 0.62, 0.45), aSeed.w) : dust ? vec3(0.55, 0.46, 1.0) : body;
      float front = dust ? 1.0 : 0.55 + 0.45 * smoothstep(-0.25, 0.25, p.z);
      vAlpha = dust ? 0.28 * aSeed.w : front * (1.0 - uOut * 0.8);
    }`;
  const fragment = `
    precision mediump float;
    varying vec3 vColor; varying float vAlpha;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      float a = smoothstep(1.0, 0.25, r) * vAlpha;
      gl_FragColor = vec4(vColor * a, a * 0.8);
    }`;

  const compile = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { document.documentElement.classList.add('no-gl'); return; }
  gl.useProgram(program);

  /* ---------- points inside and around the mark ---------- */
  const BODY = 'M190 110H254A56 56 0 0 1 310 166V274A56 56 0 0 1 254 330H146A56 56 0 0 1 90 274V210H166A24 24 0 0 0 190 186Z';
  const CORNER = 'M98 92H142A26 26 0 0 1 168 118V162A26 26 0 0 1 142 188H98A26 26 0 0 1 72 162V118A26 26 0 0 1 98 92Z';
  function sample(path) {
    const S = 260, c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.translate(S / 2 - 191, S / 2 - 211); g.fill(new Path2D(path));
    const a = g.getImageData(0, 0, S, S).data, inside = [], edge = [];
    const on = (x, y) => a[(y * S + x) * 4 + 3] > 127;
    for (let y = 2; y < S - 2; y++) for (let x = 2; x < S - 2; x++) {
      if (!on(x, y)) continue;
      const p = [(x - S / 2) / 118, (S / 2 - y) / 118];
      (on(x - 2, y) && on(x + 2, y) && on(x, y - 2) && on(x, y + 2) ? inside : edge).push(p);
    }
    return { inside, edge };
  }
  const small = Math.min(innerWidth, innerHeight) < 620;
  const data = [];
  const seed = () => [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random()];
  const jitter = () => (Math.random() - 0.5) / 118;
  function fill(shape, group, count) {
    const depth = 0.34;
    for (let i = 0; i < count; i++) {
      const roll = Math.random(), list = roll < 0.66 ? shape.inside : shape.edge;
      const [x, y] = list[(Math.random() * list.length) | 0];
      // faces get most points, the walls and rim make the thickness readable
      const z = roll < 0.5 ? depth / 2 : roll < 0.66 ? -depth / 2 : roll < 0.8 ? (Math.random() < 0.5 ? 1 : -1) * depth / 2 : (Math.random() - 0.5) * depth;
      data.push(x + jitter(), y + jitter(), z, ...seed(), group);
    }
  }
  fill(sample(BODY), 0, small ? 11000 : 24000);
  fill(sample(CORNER), 1, small ? 2400 : 5200);
  for (let i = 0; i < (small ? 350 : 900); i++) data.push(Math.random() * 6 - 3, Math.random() * 3.2 - 1.6, Math.random() * 1.6 - 1.4, ...seed(), 2);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  [['aPos', 3, 0], ['aSeed', 4, 3], ['aGroup', 1, 7]].forEach(([name, size, offset]) => {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 32, offset * 4);
  });
  const count = data.length / 8;
  const u = Object.fromEntries(['uT', 'uIn', 'uLift', 'uOut', 'uAspect', 'uScale', 'uSize', 'uRot', 'uOffset'].map((n) => [n, gl.getUniformLocation(program, n)]));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  /* ---------- layout, input, loop ---------- */
  let narrow = false, lift = -0.03, visible = true, frame = 0, start = 0;
  const pointer = { x: 0, y: 0 }, turn = { x: -0.45, y: 0.14 };
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.6), w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    narrow = w < 860;
    gl.uniform1f(u.uAspect, w / h);
    let scale = Math.min(0.54, (w / h) * 0.34);
    lift = -0.03;
    if (narrow) {
      // on a phone the mark sits in whatever room is left between the header and the headline
      const header = 76, free = Math.max(130, hero.querySelector('.hero-copy').offsetTop - header);
      scale = Math.min((w / h) * 0.57, (free * 0.74) / h);
      lift = 1 - ((header + free * 0.56) * 2) / h;
    }
    gl.uniform1f(u.uScale, scale);
    // points grow with the screen so the shape stays equally dense and bright
    gl.uniform1f(u.uSize, (narrow ? 2.1 : 2.5 * Math.max(1, h / 760)) * dpr);
  }
  function draw(now) {
    start ||= now;
    const t = (now - start) / 1000;
    const out = Math.min(1, Math.max(0, scrollY / (hero.offsetHeight * 0.85)));
    const side = document.documentElement.dir === 'rtl' ? -1 : 1;
    const wantX = still ? -0.45 : pointer.x * 0.55 + Math.sin(t * 0.45) * 0.28 - 0.18;
    const wantY = still ? 0.14 : pointer.y * 0.3 + 0.1;
    turn.x += (wantX - turn.x) * 0.05; turn.y += (wantY - turn.y) * 0.05;
    gl.uniform1f(u.uT, still ? 0 : t);
    gl.uniform1f(u.uIn, still ? 1 : Math.min(1, t / 2.4));
    gl.uniform1f(u.uLift, still ? 0.6 : 0.55 + 0.45 * Math.sin(t * 0.9) + out);
    gl.uniform1f(u.uOut, out);
    gl.uniform2f(u.uRot, turn.x * side * -1, turn.y);
    gl.uniform2f(u.uOffset, narrow ? 0 : 0.43 * side, lift);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
  }
  function loop(now) { draw(now); frame = visible && !document.hidden ? requestAnimationFrame(loop) : 0; }
  const wake = () => { if (!still && !frame && visible && !document.hidden) frame = requestAnimationFrame(loop); };
  const paint = () => { resize(); if (still) draw(performance.now()); };

  addEventListener('resize', paint);
  document.addEventListener('visibilitychange', wake);
  addEventListener('langchange', paint); // the headline's height differs between the two languages
  document.fonts.ready.then(paint);
  addEventListener('pointermove', (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(hero);
  paint();
  wake();
})();
