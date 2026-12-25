// 3D chess hall with Sir Yousuf's photo standing on the board. Swap the image file to change the photo.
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
  room.add(new T.Mesh(new T.SphereGeometry(30, 16, 12), new T.MeshBasicMaterial({ color: 0x8c8674, side: T.BackSide })));
  box('#fffaf0', 9, [-9, 6, 4], [.2, 9, 4]); box('#fffaf0', 7, [9, 6, 4], [.2, 9, 3]); box('#ffffff', 6, [0, 13, 0], [9, .2, 9]); box('#ffe9a8', 2.2, [0, 5, -12], [16, 5, .2]); box('#1a1710', 1, [0, -6, 0], [40, .2, 40]);
  const pm = new T.PMREMGenerator(ren); scene.environment = pm.fromScene(room, .03).texture;

  const sun = new T.DirectionalLight('#fff3d8', 2.6); sun.position.set(-5, 9, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 }); scene.add(sun);

  const ivory = new T.MeshPhysicalMaterial({ color: '#f3ead0', roughness: .32, clearcoat: .7, clearcoatRoughness: .2 });
  const black = new T.MeshPhysicalMaterial({ color: '#0d0c0a', roughness: .24, clearcoat: 1, clearcoatRoughness: .1 });
  const gold = new T.MeshStandardMaterial({ color: '#f2b61c', roughness: .2, metalness: 1 });

  // Turned profiles: each group is one smooth curve, joins between groups stay crisp
  const turn = gs => { const p = []; gs.forEach(g => p.push(...(g.length > 2 ? new T.SplineCurve(g.map(q => new T.Vector2(...q))).getPoints(g.length * 5) : g.map(q => new T.Vector2(...q))))); p.forEach(q => q.x = Math.max(q.x, .0001)); return new T.LatheGeometry(p, 48); };
  const foot = (h, n) => [[[0, 0], [.44, 0]], [[.44, 0], [.47, .05], [.46, .12], [.42, .15]], [[.42, .15], [.37, .17]], [[.37, .17], [.4, .22], [.34, .28]], [[.33, .28], [.22, .44], [n + .02, h * .7], [n, h]], [[n, h], [n + .12, h + .02]], [[n + .12, h + .02], [n + .14, h + .05], [n + .1, h + .08]], [[n + .1, h + .08], [n - .01, h + .1]]];
  const ball = (r, y) => new T.SphereGeometry(r, 32, 20).translate(0, y, 0);
  const merge = a => { const g = new T.BufferGeometry(), P = [], N = []; a.forEach(x => { x = x.index ? x.toNonIndexed() : x; for (const v of x.attributes.position.array) P.push(v); for (const v of x.attributes.normal.array) N.push(v); }); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return g; };
  const ringOf = (n, r, y, f) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return f().rotateY(-a).translate(Math.cos(a) * r, y, Math.sin(a) * r); });
  const crown = (h, n) => [...foot(h, n), [[n, h + .1], [n + .03, h + .24], [n + .13, h + .46]], [[n + .13, h + .46], [n + .08, h + .47]], [[n + .08, h + .47], [n, h + .56], [0, h + .6]]];
  const horse = () => { const s = new T.Shape(); s.moveTo(-.27, 0); s.bezierCurveTo(-.36, .34, -.3, .72, -.02, .93); s.lineTo(.0, 1.07); s.lineTo(.1, .95); s.bezierCurveTo(.24, .9, .33, .74, .46, .57); s.bezierCurveTo(.5, .49, .43, .4, .34, .42); s.bezierCurveTo(.24, .47, .16, .5, .08, .46); s.bezierCurveTo(.12, .3, .27, .2, .26, 0); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelSize: .06, bevelThickness: .09, bevelSegments: 5, curveSegments: 18 }); g.translate(0, .32, -.08); g.computeVertexNormals(); return g; };
  const K = {
    pawn: { g: merge([turn(foot(.8, .13)), ball(.21, 1.07)]), y: .85, r: .26 },
    rook: { g: merge([turn([...foot(.95, .18), [[.18, 1.05], [.3, 1.1]], [[.3, 1.1], [.3, 1.3]], [[.3, 1.3], [.21, 1.3]], [[.21, 1.3], [.21, 1.2]], [[.21, 1.2], [0, 1.2]]]), ...ringOf(6, .255, 1.35, () => new T.BoxGeometry(.09, .12, .16))]), y: 1, r: .31 },
    knight: { g: merge([turn([...foot(.3, .3).slice(0, 4), [[.34, .28], [.3, .34]], [[.3, .34], [0, .34]]]), horse()]), y: .3, r: .35 },
    bishop: { g: merge([turn([...foot(1.12, .13), [[.12, 1.22], [.21, 1.34], [.19, 1.48], [.08, 1.66], [.03, 1.68]]]), ball(.055, 1.72)]), y: 1.17, r: .26 },
    queen: { g: merge([turn(crown(1.36, .14)), ...ringOf(9, .25, 1.84, () => new T.SphereGeometry(.045, 12, 8)), ball(.07, 2)]), y: 1.41, r: .27 },
    king: { g: merge([turn(crown(1.52, .15))]), y: 1.57, r: .28 }
  };
  const top = merge([new T.SphereGeometry(.105, 32, 20).scale(1, 1.15, 1).translate(0, 2.24, 0), new T.CylinderGeometry(.05, .09, .06, 32).translate(0, 2.13, 0), new T.SphereGeometry(.035, 20, 12).translate(0, 2.385, 0)]);

  const world = new T.Group(), sides = [new T.Group(), new T.Group()], SQ = 1.1; world.add(...sides); scene.add(world);
  const back = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'], m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), one = new T.Vector3(1, 1, 1);
  sides.forEach((G, s) => {
    const sg = s ? 1 : -1, by = {};
    for (let i = 0; i < 8; i++) { const z = 2.75 - i * SQ; (by.pawn ||= []).push([0, z]); (by[back[i]] ||= []).push([sg * SQ, z]); }
    for (const k in by) {
      const a = by[k], me = new T.InstancedMesh(K[k].g, s ? black : ivory, a.length), ri = new T.InstancedMesh(new T.TorusGeometry(K[k].r, .022, 10, 48).rotateX(Math.PI / 2), gold, a.length);
      a.forEach(([x, z], i) => { q.setFromAxisAngle(up, k == 'knight' ? (s ? Math.PI : 0) - sg * .5 : 0); me.setMatrixAt(i, m4.compose(new T.Vector3(x, 0, z), q, one)); ri.setMatrixAt(i, m4.compose(new T.Vector3(x, K[k].y, z), q, one)); if (k == 'king') { const t = new T.Mesh(top, gold); t.position.set(x, 0, z); G.add(t); } });
      me.castShadow = me.receiveShadow = true; me.frustumCulled = ri.frustumCulled = false; G.add(me, ri);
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

  // Checkered floor that fades out with distance
  const N = 24, c2 = document.createElement('canvas'); c2.width = c2.height = N * 32; const x2 = c2.getContext('2d'), tex = new T.CanvasTexture(c2); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const a2 = document.createElement('canvas'); a2.width = a2.height = 256; const ax = a2.getContext('2d'), gr = ax.createRadialGradient(128, 128, 20, 128, 128, 118); gr.addColorStop(0, '#fff'); gr.addColorStop(.45, '#fff'); gr.addColorStop(1, '#000'); ax.fillStyle = gr; ax.fillRect(0, 0, 256, 256);
  const floor = new T.Mesh(new T.PlaneGeometry(N * SQ, N * SQ).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: tex, alphaMap: new T.CanvasTexture(a2), transparent: true, roughness: .28, metalness: .05, envMapIntensity: .55 })); floor.receiveShadow = true; floor.position.set(SQ / 2, 0, SQ / 2); scene.add(floor);

  const theme = () => { const d = document.getElementById('sw').getAttribute('aria-checked') == 'true'; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { x2.fillStyle = (i + j) % 2 ? (d ? '#080705' : '#14120c') : (d ? '#6b5512' : '#fffaf0'); x2.fillRect(i * 32, j * 32, 32, 32); } tex.needsUpdate = true; scene.environmentIntensity = d ? .62 : 1; sun.intensity = d ? 1.7 : 2.6; ren.shadowMap.needsUpdate = true; dirty = true; };

  let dirty = true, mx = 0, my = 0, cx = 0, cy = 0, seen = true, W = 0, D = 14, Y = 1.75, L = 1.55;
  const size = () => {
    W = stage.clientWidth; const H = stage.clientHeight, r = W / H; if (!W || !H) return;
    ren.setPixelRatio(Math.min(devicePixelRatio, 1.75)); ren.setSize(W, H, false); cam.aspect = r;
    const tall = r < 1.05, half = tall ? 1.65 : Math.min(3.3, 1.2 + r * 1.1);
    sides[0].position.x = -Math.round(half / SQ) * SQ; sides[1].position.x = Math.round(half / SQ) * SQ;
    D = tall ? 13.5 : 11.5; L = tall ? 2.75 : 1.95; Y = tall ? 2.5 : 1.9; cam.updateProjectionMatrix(); ren.shadowMap.needsUpdate = true; dirty = true;
  };
  const draw = t => {
    const s = Math.min(1, scrollY / innerHeight); cx += (mx - cx) * .06; cy += (my - cy) * .06;
    const a = still ? 0 : cx * .13 + Math.sin(t / 5200) * .035;
    cam.position.set(Math.sin(a) * D, Y + s * 2.6 - cy * .25, Math.cos(a) * D - s * 2.2); cam.lookAt(0, L - s * .5, 0);
    if (HERO_PHOTO) lead.rotation.y = a; else if (!still) lead.rotation.y = t / 6000;
    ren.render(scene, cam);
  };
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  ren.shadowMap.autoUpdate = false; theme(); size();
  const sizeWatch = new ResizeObserver(size); sizeWatch.observe(stage); addEventListener('mym-theme', theme);
  let raf = 0; const loop = t => { raf = 0; if (!seen || document.hidden) return; if (!still || dirty) draw(t); dirty = false; raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const seeWatch = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }); seeWatch.observe(stage);
  document.addEventListener('visibilitychange', wake); wake(); cv.classList.add('on');
}
const start = () => hero().catch(e => console.warn('3D hero unavailable', e));
if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1200 }); else setTimeout(start, 300);
