// 3D chess hall: crystal against obsidian, with Sir Yousuf's photo standing on the board. Swap the image file to change the photo.
const HERO_PHOTO = 'img/yousuf-memon.webp';
const THREE_URL = './three.module.min.js';

async function hero() {
  const T = await import(THREE_URL);
  const stage = document.getElementById('stage'), cv = document.getElementById('c');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ren = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
  ren.toneMapping = T.NeutralToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 80);

  // Studio reflections: a few soft boxes in a dark or light room
  const room = new T.Scene(), box = (c, i, p, s) => { const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i) })); m.position.set(...p); room.add(m); };
  room.add(new T.Mesh(new T.SphereGeometry(30, 16, 12), new T.MeshBasicMaterial({ color: 0x6f6957, side: T.BackSide })));
  box('#fffaf0', 11, [-9, 6, 4], [.2, 9, 1.5]); box('#fffaf0', 9, [-9, 6, 7], [.2, 9, .7]); box('#fffaf0', 9, [9, 6, 4], [.2, 9, 1.6]); box('#ffffff', 7, [0, 13, 0], [9, .2, 5]); box('#ffe2a0', 3, [0, 5, -12], [18, 4, .2]); box('#050402', 1, [-7, 4, -7], [2, 14, .2]); box('#050402', 1, [7, 4, -7], [2, 14, .2]); box('#14110b', 1, [0, -6, 0], [40, .2, 40]);
  const pm = new T.PMREMGenerator(ren); scene.environment = pm.fromScene(room, .015).texture;

  const sun = new T.DirectionalLight('#fff3d8', 2.6); sun.position.set(-5, 9, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 }); scene.add(sun);

  const crystal = new T.MeshPhysicalMaterial({ color: '#fffdf6', roughness: .07, transmission: .94, thickness: .55, ior: 1.46, attenuationColor: '#e9c25e', attenuationDistance: 2.6, clearcoat: 1, clearcoatRoughness: .04, specularIntensity: 1, envMapIntensity: 1.25 });
  const onyx = new T.MeshPhysicalMaterial({ color: '#0b0a08', roughness: .13, clearcoat: 1, clearcoatRoughness: .03, sheen: .3, sheenColor: '#5a4310', envMapIntensity: 1.15 });
  const gold = new T.MeshStandardMaterial({ color: '#d9a638', roughness: .48, metalness: .85 });
  const dimC = new T.MeshStandardMaterial({ color: '#e9dfc4', roughness: .5 }), dimO = new T.MeshStandardMaterial({ color: '#0b0a08', roughness: .3 });

  // Turned profiles: each group is one smooth curve, joins between groups stay crisp
  const turn = gs => { const p = []; gs.forEach(g => p.push(...(g.length > 2 ? new T.SplineCurve(g.map(q => new T.Vector2(...q))).getPoints(g.length * 5) : g.map(q => new T.Vector2(...q))))); p.forEach(q => q.x = Math.max(q.x, .0001)); return new T.LatheGeometry(p, 72); };
  const foot = (h, n) => [[[0, 0], [.45, 0]], [[.45, 0], [.485, .035], [.485, .1], [.45, .135]], [[.45, .135], [.415, .148]], [[.415, .148], [.385, .185], [.4, .225], [.365, .258]], [[.365, .258], [.335, .268]], [[.335, .268], [.235, .4], [n + .03, h * .68], [n, h]], [[n, h], [n + .12, h + .018]], [[n + .12, h + .018], [n + .15, h + .045], [n + .115, h + .075]], [[n + .115, h + .075], [n + .055, h + .085]], [[n + .055, h + .085], [n + .08, h + .108], [n + .045, h + .13]], [[n + .045, h + .13], [n - .005, h + .14]]];
  const ball = (r, y) => new T.SphereGeometry(r, 32, 20).translate(0, y, 0);
  const merge = a => { const g = new T.BufferGeometry(), P = [], N = []; a.forEach(x => { x = x.index ? x.toNonIndexed() : x; for (const v of x.attributes.position.array) P.push(v); for (const v of x.attributes.normal.array) N.push(v); }); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return g; };
  const ringOf = (n, r, y, f) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return f().rotateY(-a).translate(Math.cos(a) * r, y, Math.sin(a) * r); });
  const crown = (h, n) => [...foot(h, n), [[n, h + .14], [n + .03, h + .28], [n + .14, h + .5]], [[n + .14, h + .5], [n + .155, h + .52], [n + .135, h + .545]], [[n + .135, h + .545], [n + .08, h + .53]], [[n + .08, h + .53], [n, h + .62], [0, h + .66]]];
  const kb = await fetch(new URL('knight.bin', document.querySelector('script[src*="hero.js"]').src)).then(r => r.arrayBuffer()), kn = new Uint32Array(kb, 0, 2), kv = new Int16Array(kb, 8, kn[0] * 3), ko = 8 + Math.ceil(kn[0] * 6 / 4) * 4;
  const horse = new T.BufferGeometry(); horse.setAttribute('position', new T.Float32BufferAttribute(Float32Array.from(kv, v => v / 20000), 3)); horse.setIndex(new T.BufferAttribute(new Uint16Array(kb, ko, kn[1] * 3), 1)); horse.computeVertexNormals(); horse.scale(1.02, 1.02, 1.02).translate(0, .315, 0);
  const K = {
    pawn: { g: merge([turn(foot(.8, .13)), ball(.215, 1.12)]), y: .845, r: .283 },
    rook: { g: merge([turn([...foot(.95, .18), [[.18, 1.09], [.21, 1.13], [.3, 1.15]], [[.3, 1.15], [.315, 1.34]], [[.315, 1.34], [.22, 1.34]], [[.22, 1.34], [.21, 1.24]], [[.21, 1.24], [0, 1.24]]]), ...ringOf(6, .265, 1.39, () => new T.BoxGeometry(.095, .12, .17))]), y: .995, r: .333 },
    knight: { g: merge([turn([...foot(.3, .3).slice(0, 4), [[.365, .258], [.34, .285], [.33, .33]], [[.33, .33], [0, .335]]]), horse]), y: .262, r: .37 },
    bishop: { g: merge([turn([...foot(1.12, .13), [[.12, 1.26], [.215, 1.39], [.195, 1.53], [.085, 1.71], [.03, 1.73]]]), ball(.06, 1.775)]), y: 1.165, r: .283 },
    queen: { g: merge([turn(crown(1.36, .14)), ...ringOf(11, .27, 1.915, () => new T.SphereGeometry(.043, 14, 10)), ball(.075, 2.07)]), y: 1.405, r: .293 },
    king: { g: merge([turn(crown(1.52, .15))]), y: 1.565, r: .303 }
  };
  const top = merge([new T.SphereGeometry(.105, 32, 20).scale(1, 1.15, 1).translate(0, 2.3, 0), new T.CylinderGeometry(.05, .09, .06, 32).translate(0, 2.19, 0), new T.SphereGeometry(.035, 20, 12).translate(0, 2.445, 0)]);

  const hops = []; const world = new T.Group(), sides = [new T.Group(), new T.Group()], SQ = 1.1; world.add(...sides); scene.add(world);
  const back = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'], m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), one = new T.Vector3(1, 1, 1);
  sides.forEach((G, s) => {
    const sg = s ? 1 : -1, by = {};
    for (let i = 0; i < 8; i++) { const z = 2.75 - i * SQ; (by.pawn ||= []).push([0, z]); (by[back[i]] ||= []).push(i == 1 ? [-sg * SQ, .55] : [sg * SQ, z]); }
    for (const k in by) {
      const a = by[k], me = new T.InstancedMesh(K[k].g, s ? onyx : crystal, a.length), torus = (r, w) => new T.InstancedMesh(new T.TorusGeometry(r, w, 12, 64).rotateX(Math.PI / 2), gold, a.length), ri = torus(K[k].r, .017), rb = torus(.462, .02);
      a.forEach(([x, z], i) => { q.setFromAxisAngle(up, k == 'knight' ? (s ? Math.PI : 0) + sg * .62 : 0); me.setMatrixAt(i, m4.compose(new T.Vector3(x, 0, z), q, one)); ri.setMatrixAt(i, m4.compose(new T.Vector3(x, K[k].y, z), q, one)); rb.setMatrixAt(i, m4.compose(new T.Vector3(x, .137, z), q, one)); if (k == 'king') { const t = new T.Mesh(top, gold); t.position.set(x, 0, z); G.add(t); } });
      me.castShadow = me.receiveShadow = true; me.frustumCulled = ri.frustumCulled = rb.frustumCulled = false; if (k == 'knight') hops.push([s, G.children.length, sg, K[k].y]); G.add(me, ri, rb);
    }
  });

  const lead = new T.Group(); world.add(lead);
  if (HERO_PHOTO) {
    const t = await new T.TextureLoader().loadAsync(HERO_PHOTO); t.colorSpace = T.SRGBColorSpace;
    const h = 3.55, p = new T.Mesh(new T.PlaneGeometry(h * t.image.width / t.image.height, h).translate(0, h / 2, 0), new T.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .05, toneMapped: false })); p.castShadow = true; p.position.y = -.03; lead.add(p); const bc = document.createElement('canvas'); bc.width = bc.height = 128; const b2 = bc.getContext('2d'), bg = b2.createRadialGradient(64, 64, 4, 64, 64, 64); bg.addColorStop(0, '#000c'); bg.addColorStop(.6, '#0005'); bg.addColorStop(1, '#0000'); b2.fillStyle = bg; b2.fillRect(0, 0, 128, 128); const bl = new T.Mesh(new T.PlaneGeometry(3.1, 1.9).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(bc), transparent: true, depthWrite: false })); bl.position.set(.05, .006, -.42); lead.add(bl);
  } else {
    const k = new T.Mesh(K.king.g, black), t = new T.Mesh(top, gold); k.castShadow = k.receiveShadow = t.castShadow = true; lead.add(k, t);
    for (const [r, y, w] of [[.28, 1.57, .024], [.285, 1.985, .02], [.44, .15, .016]]) { const g = new T.Mesh(new T.TorusGeometry(r, w, 12, 64).rotateX(Math.PI / 2), gold); g.position.y = y; lead.add(g); }
    lead.scale.setScalar(1.62);
  }
  lead.position.z = .55;

  // Only the glass sees this wall: it gives the crystal something to bend
  const bw = document.createElement('canvas'); bw.width = 512; bw.height = 128; const bx = bw.getContext('2d'), bt = new T.CanvasTexture(bw); bt.colorSpace = T.SRGBColorSpace;
  const wall = new T.Mesh(new T.PlaneGeometry(40, 12).translate(0, 4, -9), new T.MeshBasicMaterial({ map: bt, toneMapped: false })); wall.onBeforeRender = r => { wall.material.colorWrite = wall.material.depthWrite = !!r.getRenderTarget(); }; wall.renderOrder = -1; scene.add(wall);

  // Checkered floor that fades out with distance
  const N = 20, TP = 96, c2 = document.createElement('canvas'); c2.width = c2.height = N * TP; const x2 = c2.getContext('2d'), tex = new T.CanvasTexture(c2); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = Math.min(16, ren.capabilities.getMaxAnisotropy());
  const a2 = document.createElement('canvas'); a2.width = a2.height = 256; const ax = a2.getContext('2d'), gr = ax.createRadialGradient(128, 128, 20, 128, 128, 122); gr.addColorStop(0, '#dcdcdc'); gr.addColorStop(.5, '#dcdcdc'); gr.addColorStop(1, '#000'); ax.fillStyle = gr; ax.fillRect(0, 0, 256, 256);
  const floor = new T.Mesh(new T.PlaneGeometry(N * SQ, N * SQ).rotateX(-Math.PI / 2), new T.MeshPhysicalMaterial({ map: tex, alphaMap: new T.CanvasTexture(a2), transparent: true, roughness: .22, metalness: 0, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .5 })); floor.receiveShadow = true; floor.position.set(SQ / 2, 0, SQ / 2); scene.add(floor);
  // what the polished floor gives back: the same hall, upside down and dimmer
  const mir = world.clone(true); mir.scale.y = -1; mir.traverse(o => { o.castShadow = o.receiveShadow = false; if (o.material == crystal) o.material = dimC; else if (o.material == onyx) o.material = dimO; }); scene.add(mir);
  let rs = 7; const rnd = () => (rs = rs * 16807 % 2147483647) / 2147483647;
  const slab = (bg, veins) => { const c = document.createElement('canvas'); c.width = c.height = 768; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 768, 768); for (const [col, n, w, bl] of veins) { x.strokeStyle = col; x.filter = bl ? `blur(${bl}px)` : 'none'; for (let i = 0; i < n; i++) { let a = rnd() * 768, b = rnd() * 768, r = rnd() * 6.28; x.lineWidth = w * (.4 + rnd()); x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 22; k++) { r += (rnd() - .5) * .9; a += Math.cos(r) * 26; b += Math.sin(r) * 26; x.lineTo(a, b); } x.stroke(); } } x.filter = 'none'; return c; };

  const theme = () => { const d = document.getElementById('sw').getAttribute('aria-checked') == 'true'; rs = 7;
    const A = d ? slab('#4b3a10', [['#6d561d', 16, 26, 10], ['#a4833455', 20, 2, 1], ['#e0bb5a40', 14, 1, 0]]) : slab('#fbf6ea', [['#eadfc6', 18, 30, 12], ['#b9a77f66', 22, 2, 1], ['#9a855666', 12, 1, 0]]), B = slab(d ? '#0a0906' : '#15130e', [[d ? '#1c180e' : '#28231a', 16, 26, 10], ['#c9a54a30', 22, 1.6, .6], ['#f3e2b045', 10, .9, 0]]);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) x2.drawImage((i + j) % 2 ? B : A, rnd() * 660 | 0, rnd() * 660 | 0, TP, TP, i * TP, j * TP, TP, TP);
    x2.fillStyle = d ? '#c89a22' : '#c49a2c'; for (let i = 0; i <= N; i++) { x2.fillRect(i * TP - 1, 0, 2, N * TP); x2.fillRect(0, i * TP - 1, N * TP, 2); }
    const w = bx.createLinearGradient(0, 0, 0, 128); (d ? ['#0f0d08', '#1c1912', '#3a2f12'] : ['#ffffff', '#fbf6e9', '#cfae5c']).forEach((c, i) => w.addColorStop(i / 2, c)); bx.fillStyle = w; bx.fillRect(0, 0, 512, 128); for (let i = 0; i < 26; i++) { bx.fillStyle = (i % 3 ? (d ? '#c9992255' : '#7a5c1266') : (d ? '#fff3cf80' : '#ffffff')); bx.fillRect(rnd() * 512, 0, 2 + rnd() * 9, 128); } bt.needsUpdate = true;
    tex.needsUpdate = true; scene.environmentIntensity = d ? .72 : 1; sun.intensity = d ? 1.8 : 2.5; crystal.attenuationColor.set(d ? '#ffd873' : '#efd48a'); ren.shadowMap.needsUpdate = true; dirty = true; };

  let dirty = true, mx = 0, my = 0, cx = 0, cy = 0, seen = true, W = 0, D = 14, Y = 1.75, L = 1.55;
  const size = () => {
    W = stage.clientWidth; const H = stage.clientHeight, r = W / H; if (!W || !H) return;
    ren.setPixelRatio(Math.min(devicePixelRatio, 1.75)); ren.setSize(W, H, false); cam.aspect = r;
    const tall = r < 1.05, half = tall ? 1.65 : Math.min(3.3, 1.2 + r * 1.1);
    const hx = Math.round(half / SQ) * SQ; sides[0].position.x = mir.children[0].position.x = -hx; sides[1].position.x = mir.children[1].position.x = hx;
    D = tall ? 13.5 : 11.5; L = tall ? 2.75 : 1.95; Y = tall ? 2.5 : 1.9; cam.updateProjectionMatrix();
    for (const [s, n, sg, y] of hops) for (const W2 of [world, mir]) [0, y, .137].forEach((h, j) => { const o = W2.children[s].children[n + j]; q.setFromAxisAngle(up, j ? 0 : (s ? Math.PI : 0) + sg * .62); o.setMatrixAt(0, m4.compose(new T.Vector3(tall ? sg * SQ : -sg * SQ, h, tall ? 1.65 : .55), q, one)); o.instanceMatrix.needsUpdate = true; });
    ren.shadowMap.needsUpdate = true; dirty = true;
  };
  const draw = t => {
    const s = Math.min(1, scrollY / innerHeight); cx += (mx - cx) * .06; cy += (my - cy) * .06;
    const a = still ? 0 : cx * .13 + Math.sin(t / 5200) * .035;
    cam.position.set(Math.sin(a) * D, Y + s * 2.6 - cy * .25, Math.cos(a) * D - s * 2.2); cam.lookAt(0, L - s * .5, 0);
    if (HERO_PHOTO) lead.rotation.y = mir.children[2].rotation.y = a; else if (!still) lead.rotation.y = t / 6000;
    ren.render(scene, cam);
  };
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  ren.shadowMap.autoUpdate = false; theme(); size();
  const sizeWatch = new ResizeObserver(size); sizeWatch.observe(stage); addEventListener('mym-theme', theme);
  // real refraction costs an extra pass: phones that cannot keep up get frosted crystal instead
  let raf = 0, fr = 0, t0 = 0; ren.transmissionResolutionScale = matchMedia('(pointer:coarse)').matches ? .4 : .7;
  const pace = t => { if (++fr == 20) t0 = t; if (fr == 70 && (t - t0) / 50 > 30) { crystal.transmission = 0; crystal.transparent = true; crystal.opacity = .62; crystal.roughness = .18; crystal.needsUpdate = true; ren.setPixelRatio(1); size(); } };
  const loop = t => { raf = 0; pace(t); if (!seen || document.hidden) return; if (!still || dirty) draw(t); dirty = false; raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const seeWatch = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }); seeWatch.observe(stage);
  document.addEventListener('visibilitychange', wake); wake(); cv.classList.add('on');
}
const start = () => hero().catch(e => console.warn('3D hero unavailable', e));
if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1200 }); else setTimeout(start, 300);
