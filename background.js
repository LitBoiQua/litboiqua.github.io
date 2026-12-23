// Animated background: drifting storm clouds with floating gold sparks.
{
// ---- easy settings ----
const SPEED = 1;        // cloud speed: 0.5 = slower, 2 = faster
const SPARKS = 45;      // how many gold sparks (0 = none)

const sky = document.getElementById('sky'), dots = document.getElementById('sparks'), btn = document.getElementById('bgtoggle');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let paused = still.matches, last = 0, t = 40, raf = 0;
try { const s = localStorage.getItem('modsite-bg'); if (s) paused = s === 'off'; } catch (e) {}

// ---- clouds (WebGL). Without WebGL the plain dark gradient in the CSS shows instead ----
const gl = sky.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
let uT, uR, ready = false;
function setup() {
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, shader(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, shader(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform vec2 r; uniform float t;
    float hash(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float v = 0., a = .5; for(int i=0;i<5;i++){ v += a*noise(p); p = mat2(1.6,1.2,-1.2,1.6)*p + 7.3; a *= .5; } return v; }
    void main(){
      vec2 p = gl_FragCoord.xy / r.y * vec2(1.7, 2.5);
      vec2 w = vec2(fbm(p + vec2(t*.05, 0.)), fbm(p + vec2(4.2, t*.035)));
      float c = fbm(p + 1.7*w + vec2(t*.09, -t*.015));
      float light = smoothstep(.38, .82, c);
      vec3 col = mix(vec3(.018,.066,.074), vec3(.075,.215,.225), light);
      col += vec3(.10,.17,.165) * pow(light, 3.);
      col *= .72 + .4 * gl_FragCoord.y / r.y;
      gl_FragColor = vec4(col, 1.);
    }`));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a');
  gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  uT = gl.getUniformLocation(p, 't'); uR = gl.getUniformLocation(p, 'r');
  ready = true;
}
if (gl) {
  setup();
  sky.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; });
  sky.addEventListener('webglcontextrestored', () => { setup(); size(); });
}

// ---- sparks ----
const cx = dots.getContext('2d');
const sparks = Array.from({ length: SPARKS }, () => ({ x: Math.random(), y: Math.random(), s: .8 + Math.random() * 1.8, v: .006 + Math.random() * .014, p: Math.random() * 6.28 }));

function draw() {
  if (ready) { gl.uniform2f(uR, sky.width, sky.height); gl.uniform1f(uT, t); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  const w = dots.width, h = dots.height;
  cx.clearRect(0, 0, w, h);
  for (const s of sparks) {
    const y = (((s.y - t * s.v) % 1) + 1) % 1, x = s.x + Math.sin(t * .25 + s.p) * .015;
    const a = (.3 + .3 * Math.sin(t * .9 + s.p)) * Math.min(1, y * 5, (1 - y) * 5);
    cx.fillStyle = `rgba(255,214,120,${a * .22})`; cx.beginPath(); cx.arc(x * w, y * h, s.s * 3.2, 0, 6.29); cx.fill();
    cx.fillStyle = `rgba(255,232,170,${a})`; cx.beginPath(); cx.arc(x * w, y * h, s.s, 0, 6.29); cx.fill();
  }
}
function size() {
  // Clouds are soft, so they are drawn small and stretched: easy on phones and laptops
  const k = Math.min(1, 640 / Math.max(innerWidth, innerHeight));
  sky.width = Math.max(1, Math.round(innerWidth * k)); sky.height = Math.max(1, Math.round(innerHeight * k));
  dots.width = innerWidth; dots.height = innerHeight;
  if (gl) gl.viewport(0, 0, sky.width, sky.height);
  draw();
}
function frame(now) {
  raf = requestAnimationFrame(frame);
  if (now - last < 32) return;               // about 30 frames a second
  t += Math.min(.1, (now - last) / 1000) * SPEED; last = now;
  draw();
}
function apply() {
  cancelAnimationFrame(raf);
  if (!paused) raf = requestAnimationFrame(frame);
  document.documentElement.classList.toggle('calm', paused);
  btn.textContent = paused ? 'Play background' : 'Pause background';
}
btn.addEventListener('click', () => { paused = !paused; try { localStorage.setItem('modsite-bg', paused ? 'off' : 'on'); } catch (e) {} apply(); });
addEventListener('resize', size);
size(); apply();
}
