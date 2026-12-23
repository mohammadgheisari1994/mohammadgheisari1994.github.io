// A heated metal plate, solved as a 2D heat equation on a coarse grid and coloured like a thermal camera.
// Two plates run side by side: one sound, one with three hidden flaws. Where they differ enough, a bracket
// appears. That is the idea behind the inspection work: learn normal, flag the deviation.
let CELL = 8;
const STEP = 1 / 60, FLAWS = [0.27, 0.56, 0.83];

const FRAG = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D heat; uniform vec2 size; uniform float seam; uniform float dpr;
out vec4 color;
float at(ivec2 p){ return texelFetch(heat, clamp(p, ivec2(0), textureSize(heat,0)-1), 0).r; }
vec4 w(float t){ float a=t*t,b=a*t; return vec4(1.-3.*t+3.*a-b, 4.-6.*a+3.*b, 1.+3.*t+3.*a-3.*b, b)/6.; }
float smoothHeat(vec2 uv){
  vec2 p = uv*vec2(textureSize(heat,0))-.5; ivec2 i=ivec2(floor(p)); vec2 f=fract(p); vec4 x=w(f.x), y=w(f.y); float s=0.;
  for(int r=0;r<4;r++) for(int c=0;c<4;c++) s+=x[c]*y[r]*at(i+ivec2(c-1,r-1));
  return s; }
vec3 iron(float t){
  vec3 c = mix(vec3(.071,.043,.180), vec3(.243,.071,.470), smoothstep(0.,.22,t));
  c = mix(c, vec3(.600,.090,.510), smoothstep(.18,.42,t));
  c = mix(c, vec3(.880,.240,.270), smoothstep(.38,.60,t));
  c = mix(c, vec3(.985,.570,.120), smoothstep(.56,.78,t));
  c = mix(c, vec3(1.,.850,.330), smoothstep(.74,.92,t));
  return mix(c, vec3(1.,.985,.900), smoothstep(.90,1.1,t)); }
void main(){
  vec2 px = vec2(gl_FragCoord.x, size.y-gl_FragCoord.y);
  float t = smoothHeat(px/size);
  vec3 c = iron(t);
  float l = t*11., d = abs(fract(l-.5)-.5)/max(fwidth(l),1e-4);
  c += vec3(.20,.17,.28)*(1.-smoothstep(.0,1.3,d))*smoothstep(.03,.09,t)*(1.-smoothstep(.6,.9,t));
  float j = abs(px.y-seam)/dpr;
  c = mix(c, c*.45+vec3(.05,.03,.10), (1.-smoothstep(.6,1.6,j))*(1.-smoothstep(.3,.7,t)));
  color = vec4(c,1.);
}`;

function glPainter(canvas) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"], [gl.FRAGMENT_SHADER, FRAG]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(shader)); return null; }
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    const u = (n) => gl.getUniformLocation(program, n);
    const size = u("size"), seam = u("seam"), dpr = u("dpr");
    return (field, W, H, seamY, ratio) => {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, W, H, 0, gl.RED, gl.FLOAT, field);
        gl.uniform2f(size, canvas.width, canvas.height);
        gl.uniform1f(seam, seamY * ratio);
        gl.uniform1f(dpr, ratio);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
}

export function startPlate() {
    const hero = document.querySelector(".hero"), canvas = document.getElementById("plate");
    const seamEl = document.getElementById("seam"), marks = document.getElementById("marks"), toggle = document.getElementById("plate-toggle");
    const paint = canvas && glPainter(canvas);
    if (!paint) { hero?.classList.add("no-plate"); return; }

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let W, H, ratio, seamY, row, now, ref, next, soft, torch, clock = 0, last = 0, visible = true, paused = false, frame = 0;
    const pointer = { x: 0, y: 0, power: 0 };
    marks.innerHTML = FLAWS.map(() => '<svg viewBox="0 0 64 64"><path d="M2 14V2h12M50 2h12v12M62 50v12H50M14 62H2V50"/></svg>').join("");
    const brackets = [...marks.children];

    function layout() {
        const box = hero.getBoundingClientRect(), seamBox = seamEl.getBoundingClientRect();
        CELL = box.width < 700 ? 5 : 8;
        ratio = Math.min(devicePixelRatio || 1, 2);
        canvas.width = Math.round(box.width * ratio);
        canvas.height = Math.round(box.height * ratio);
        W = Math.max(40, Math.round(box.width / CELL));
        H = Math.max(40, Math.round(box.height / CELL));
        seamY = seamBox.top - box.top + seamBox.height / 2;
        row = Math.round(seamY / CELL - 0.5);
        now = new Float32Array(W * H); ref = new Float32Array(W * H); next = new Float32Array(W * H); soft = new Float32Array(W * H).fill(1);
        FLAWS.forEach((f, i) => {
            const cx = f * W, cy = row + [1, -1, 1][i];
            for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++)
                soft[y * W + x] *= 1 - 0.93 * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / 7);
        });
        torch = -W * 0.08;
        for (let i = 0; i < 60 * 5.5; i++) step();
    }

    function diffuse(src, flawed) {
        for (let y = 1; y < H - 1; y++) for (let x = 1, i = y * W + 1; x < W - 1; x++, i++) {
            const s = flawed ? soft[i] : 1;
            const flux = src[i - 1] + src[i + 1] + src[i - W] + src[i + W] - 4 * src[i];
            next[i] = (src[i] + 0.17 * s * flux) * (1 - 0.0065 * s);
        }
        src.set(next);
    }

    function deposit(x, y, power, radius) {
        const r = Math.ceil(radius * 2.5);
        for (let j = Math.max(1, Math.floor(y - r)); j <= Math.min(H - 2, y + r); j++)
            for (let i = Math.max(1, Math.floor(x - r)); i <= Math.min(W - 2, x + r); i++) {
                const q = power * Math.exp(-((i - x) ** 2 + (j - y) ** 2) / (radius * radius)), k = j * W + i;
                now[k] = Math.min(1.15, now[k] + q);
                ref[k] = Math.min(1.15, ref[k] + q);
            }
    }

    function step() {
        clock += STEP;
        torch += (W * 1.3) / (60 * 11);
        if (torch > W * 1.3) torch = -W * 0.08;
        deposit(torch, row + Math.sin(clock * 9) * 0.9, 0.2, 2.1);
        // The pointer stays in the violet range so the text above it keeps its contrast.
        if (pointer.power > 0.01) {
            const k = Math.round(pointer.y) * W + Math.round(pointer.x);
            if ((now[k] || 0) < 0.36) deposit(pointer.x, pointer.y, 0.05 * pointer.power, 3.2);
            pointer.power *= 0.93;
        }
        diffuse(now, true);
        diffuse(ref, false);
    }

    function draw() {
        paint(now, W, H, seamY, ratio);
        const span = Math.round(W * 0.1);
        FLAWS.forEach((f, n) => {
            const from = Math.max(1, Math.round(f * W) - span), to = Math.min(W - 2, Math.round(f * W) + span);
            let best = 0, bx = 0, by = 0;
            for (let y = row - 5; y <= row + 5; y++) for (let x = from; x <= to; x++) {
                const d = now[y * W + x] - ref[y * W + x];
                if (d > best) { best = d; bx = x; by = y; }
            }
            // Wait until the torch has moved on: a deviation means something only while cooling.
            const show = best > 0.1 && torch > f * W + W * 0.05;
            brackets[n].style.opacity = show ? 1 : 0;
            if (show) brackets[n].style.transform = `translate(${((bx + 0.5) * CELL).toFixed(0)}px, ${((by + 0.5) * CELL).toFixed(0)}px) translate(-50%, -50%)`;
        });
    }

    function tick(time) {
        frame = 0;
        const elapsed = Math.min(0.05, (time - last) / 1000 || STEP);
        last = time;
        for (let t = 0; t < Math.max(1, Math.round(elapsed / STEP)); t++) step();
        draw();
        run();
    }
    const run = () => { if (!frame && visible && !paused && !document.hidden) frame = requestAnimationFrame(tick); };
    const setPaused = (value) => {
        paused = value;
        toggle.setAttribute("aria-pressed", String(value));
        if (value) { cancelAnimationFrame(frame); frame = 0; } else run();
    };

    layout();
    draw();
    setPaused(still.matches);
    toggle.addEventListener("click", () => setPaused(!paused));
    still.addEventListener("change", () => setPaused(still.matches));
    hero.addEventListener("pointermove", (e) => {
        const box = hero.getBoundingClientRect();
        pointer.x = (e.clientX - box.left) / CELL; pointer.y = (e.clientY - box.top) / CELL; pointer.power = 1;
    });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(hero);
    document.addEventListener("visibilitychange", run);
    let size = `${hero.clientWidth}x${hero.clientHeight}`;
    new ResizeObserver(() => {
        const s = `${hero.clientWidth}x${hero.clientHeight}`;
        if (s !== size) { size = s; layout(); draw(); }
    }).observe(hero);
    document.fonts?.ready.then(() => { layout(); draw(); });
}
