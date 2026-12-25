import * as THREE from 'three';
import { Obstacle } from './collision';
import { ARENA_HALF, WALL_HEIGHT } from './constants';

export interface Arena {
  obstacles: Obstacle[];
  spawnPoints: THREE.Vector3[];
  collidables: THREE.Object3D[];
  /** 当前场地名称(飘字/横幅用)。 */
  layoutName: string;
  /** B4:切换场地(布局+主题)。obstacles/collidables 数组本体保持引用不变。 */
  setLayout(index: number): void;
}

/** B4:M2 四套布局 = 四张主题地图。x, z, sizeX, sizeZ, height;避开玩家出生点 (0,16) 附近。 */
const COVER_LAYOUTS: { name: string; covers: [number, number, number, number, number][] }[] = [
  {
    name: '熔火船坞',
    covers: [
      [-9, -9, 3.2, 1.2, 1.5],
      [9, -9, 3.2, 1.2, 1.5],
      [-9, 9, 3.2, 1.2, 1.5],
      [9, 9, 3.2, 1.2, 1.5],
      [-4.5, 0, 1.2, 3.2, 1.5],
      [4.5, 0, 1.2, 3.2, 1.5],
      [0, -12.5, 2.2, 2.2, 1.5],
      [0, 12.5, 2.2, 2.2, 1.5],
      [0, 0, 2, 2, 2.4],
    ],
  },
  {
    name: '冰晶裂原',
    covers: [
      [-10, -7, 1.2, 10, 1.5],
      [10, -7, 1.2, 10, 1.5],
      [-10, 7, 1.2, 10, 1.5],
      [10, 7, 1.2, 10, 1.5],
      [0, -11, 8, 1.2, 1.5],
      [0, 8.5, 8, 1.2, 1.5],
      [-5, 0, 2.2, 2.2, 1.5],
      [5, 0, 2.2, 2.2, 1.5],
    ],
  },
  {
    name: '轨道天穹',
    covers: [
      [-6, -6, 2.4, 2.4, 2.8],
      [6, -6, 2.4, 2.4, 2.8],
      [-6, 6, 2.4, 2.4, 2.8],
      [6, 6, 2.4, 2.4, 2.8],
      [-13, 0, 2, 2, 1.5],
      [13, 0, 2, 2, 1.5],
      [0, -14, 2, 2, 1.5],
      [0, 10, 2, 2, 1.5],
      [-13, -13, 3, 1.2, 1.5],
      [13, 13, 3, 1.2, 1.5],
    ],
  },
  {
    name: '异星遗迹',
    covers: [
      [8, 0, 2.6, 2.6, 2.2],
      [-8, 0, 2.6, 2.6, 2.2],
      [0, 8, 2.6, 2.6, 2.2],
      [5.7, 5.7, 2.2, 2.2, 1.5],
      [-5.7, 5.7, 2.2, 2.2, 1.5],
      [5.7, -5.7, 2.2, 2.2, 1.5],
      [-5.7, -5.7, 2.2, 2.2, 1.5],
      [0, -13, 2.2, 2.2, 1.5],
      [14, 14, 3.2, 1.2, 1.5],
      [-14, -14, 3.2, 1.2, 1.5],
    ],
  },
];

export const ARENA_LAYOUT_NAMES: string[] = COVER_LAYOUTS.map((l) => l.name);

/** M2:四张主题地图的调色板。每个字段都是可辨识的主题色。 */
const THEMES = [
  {
    // 0 熔火船坞:熔橙 + 钢灰
    skyTop: '#170502',
    skyMid: '#3a0e04',
    skyBottom: '#69200a',
    fog: 0x1a0a05,
    fogNear: 30,
    fogFar: 130,
    floor: 0x241a16,
    grid: [0xff7a2f, 0x2a1408],
    wall: 0x2b2320,
    glow: 0xff7a2f,
    hemiSky: 0xd88a5a,
    hemiGround: 0x201008,
    rim: 0xffb27a,
    rimIntensity: 0.95,
    point: 0xff8a3c,
    pointIntensity: 50,
    cover: 0x3a2f28,
    coverTop: 0xff8c42,
  },
  {
    // 1 冰晶裂原:冰蓝 + 白
    skyTop: '#03101d',
    skyMid: '#0a2438',
    skyBottom: '#1d4a66',
    fog: 0x0b1d2b,
    fogNear: 26,
    fogFar: 135,
    floor: 0x1b2733,
    grid: [0x7fd4ff, 0x14222e],
    wall: 0x2c3d4e,
    glow: 0x9fe8ff,
    hemiSky: 0xa8d8f0,
    hemiGround: 0x16222e,
    rim: 0xcfe9ff,
    rimIntensity: 1.15,
    point: 0x9fe8ff,
    pointIntensity: 46,
    cover: 0x35485c,
    coverTop: 0x7fd4ff,
  },
  {
    // 2 轨道天穹:深蓝 + 紫
    skyTop: '#020210',
    skyMid: '#080b28',
    skyBottom: '#151d4a',
    fog: 0x070a18,
    fogNear: 32,
    fogFar: 150,
    floor: 0x131629,
    grid: [0x8a6fff, 0x191c33],
    wall: 0x23263f,
    glow: 0x8a6fff,
    hemiSky: 0x8a94d8,
    hemiGround: 0x121226,
    rim: 0xa99fff,
    rimIntensity: 1.05,
    point: 0x9a8cff,
    pointIntensity: 48,
    cover: 0x2f3352,
    coverTop: 0x8a6fff,
  },
  {
    // 3 异星遗迹:青绿 + 紫
    skyTop: '#02120a',
    skyMid: '#062417',
    skyBottom: '#0e3b25',
    fog: 0x07160e,
    fogNear: 28,
    fogFar: 138,
    floor: 0x16241b,
    grid: [0x4fe08a, 0x12241a],
    wall: 0x243528,
    glow: 0x54ff9f,
    hemiSky: 0x7fd8a8,
    hemiGround: 0x0f1f16,
    rim: 0x8fffbe,
    rimIntensity: 0.9,
    point: 0x54e08a,
    pointIntensity: 42,
    cover: 0x2c4234,
    coverTop: 0x54ff9f,
  },
] as const;

/** M2:按主题重建场地(天空穹顶/雾/灯光/地面/墙体/掩体)。布局与出生点不变。 */
export function buildArena(scene: THREE.Scene): Arena {
  const H = ARENA_HALF;
  const obstacles: Obstacle[] = [];
  const collidables: THREE.Object3D[] = [];

  // 固定引用,主题切换时改属性不重建对象
  const hemi = new THREE.HemisphereLight(0x8fb4d8, 0x141a26, 0.75);
  scene.add(hemi);
  const rim = new THREE.DirectionalLight(0x9fc3ff, 1.1);
  rim.position.set(28, 42, -18);
  scene.add(rim);
  const pointLights: THREE.PointLight[] = [];
  for (const [lx, lz] of [
    [-10, -10],
    [10, -10],
    [-10, 10],
    [10, 10],
  ] as const) {
    const point = new THREE.PointLight(0x7fd4ff, 55, 34, 2);
    point.position.set(lx, 4.2, lz);
    scene.add(point);
    pointLights.push(point);
  }

  scene.background = new THREE.Color(0x05070d);
  scene.fog = new THREE.Fog(0x05070d, 30, 150);

  // ---------- 可换主题的网格 ----------
  const skyMat = new THREE.MeshBasicMaterial({
    side: THREE.BackSide,
    fog: false,
    depthWrite: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), skyMat);
  scene.add(sky);

  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x161d29,
    roughness: 0.85,
    metalness: 0.1,
  });
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(H * 2 + 2, H * 2 + 2),
    floorMat
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const gridMat = new THREE.LineBasicMaterial({ color: 0x2a6f8f });
  const grid = buildGridLines(H * 2, 20, gridMat);
  grid.position.y = 0.02;
  scene.add(grid);

  // 中央着陆环 + 四角标点(随主题色)
  const padMat = new THREE.MeshBasicMaterial({
    color: 0x1fd7ff,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const padRing = new THREE.Mesh(
    new THREE.RingGeometry(2.4, 2.7, 48),
    padMat
  );
  padRing.rotation.x = -Math.PI / 2;
  padRing.position.y = 0.03;
  scene.add(padRing);

  const cornerMat = new THREE.MeshBasicMaterial({
    color: 0x2ee6c8,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const cornerGeo = new THREE.CircleGeometry(1.1, 24);
  for (const [cx, cz] of [
    [-16, -16],
    [16, -16],
    [-16, 16],
    [16, 16],
  ] as const) {
    const pad = new THREE.Mesh(cornerGeo, cornerMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(cx, 0.03, cz);
    scene.add(pad);
  }

  // ---------- 墙壁(几何固定,材质随主题) ----------
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x232e40,
    roughness: 0.6,
    metalness: 0.25,
  });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x1fd7ff });

  const addWall = (sizeX: number, sizeZ: number, x: number, z: number): void => {
    const geo = new THREE.BoxGeometry(sizeX, WALL_HEIGHT, sizeZ);
    const mesh = new THREE.Mesh(geo, wallMat);
    mesh.position.set(x, WALL_HEIGHT / 2, z);
    scene.add(mesh);
    collidables.push(mesh);
    obstacles.push({
      minX: x - sizeX / 2,
      maxX: x + sizeX / 2,
      minZ: z - sizeZ / 2,
      maxZ: z + sizeZ / 2,
      height: WALL_HEIGHT,
    });
  };

  const T = 1; // 墙厚
  addWall(H * 2 + T * 2, T, 0, -(H + T / 2)); // 北
  addWall(H * 2 + T * 2, T, 0, H + T / 2); // 南
  addWall(T, H * 2 + T * 2, -(H + T / 2), 0); // 西
  addWall(T, H * 2 + T * 2, H + T / 2, 0); // 东

  const stripY = 3;
  for (const [sx, sz, sxp, szp] of [
    [H * 2, 0.06, 0, -H + 0.04],
    [H * 2, 0.06, 0, H - 0.04],
    [0.06, H * 2, -H + 0.04, 0],
    [0.06, H * 2, H - 0.04, 0],
  ] as const) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.14, sz), glowMat);
    mesh.position.set(sxp, stripY, szp);
    scene.add(mesh);
  }

  // 记录静态部分长度,setLayout 时截断后重建掩体
  const wallObstacleCount = obstacles.length;
  const wallCollidableCount = collidables.length;

  const coverMat = new THREE.MeshStandardMaterial({
    color: 0x2c3a4e,
    roughness: 0.6,
    metalness: 0.2,
  });
  const coverTopMat = new THREE.MeshBasicMaterial({ color: 0x18b8a0 });
  const coverGroup = new THREE.Group();
  scene.add(coverGroup);

  // ---------- M2:每主题专属的远景与地标(整组显示/隐藏) ----------
  // 星点材质按主题共用:轨道天穹显示两层星,其余主题隐藏
  const starLayers = buildStarLayers(scene);
  const decorGroups = THEMES.map(() => {
    const g = new THREE.Group();
    g.visible = false;
    scene.add(g);
    return g;
  });
  buildForgeDecor(decorGroups[0]);
  buildIceDecor(decorGroups[1]);
  buildOrbitDecor(decorGroups[2]);
  buildAlienDecor(decorGroups[3]);

  const arena: Arena = {
    obstacles,
    collidables,
    layoutName: COVER_LAYOUTS[0].name,
    spawnPoints: [
      new THREE.Vector3(-17, 0, -17),
      new THREE.Vector3(17, 0, -17),
      new THREE.Vector3(-17, 0, 17),
      new THREE.Vector3(17, 0, 17),
      new THREE.Vector3(0, 0, -17),
      new THREE.Vector3(0, 0, 17),
      new THREE.Vector3(-17, 0, 0),
      new THREE.Vector3(17, 0, 0),
    ],
    setLayout(index: number): void {
      const n = COVER_LAYOUTS.length;
      const idx = ((Math.floor(index) % n) + n) % n;

      // ---- 主题应用 ----
      const t = THEMES[idx];
      const fog = scene.fog as THREE.Fog;
      fog.color.setHex(t.fog);
      fog.near = t.fogNear;
      fog.far = t.fogFar;
      (scene.background as THREE.Color).setHex(t.fog);
      hemi.color.setHex(t.hemiSky);
      hemi.groundColor.setHex(t.hemiGround);
      rim.color.setHex(t.rim);
      rim.intensity = t.rimIntensity;
      for (const pl of pointLights) {
        pl.color.setHex(t.point);
        pl.intensity = t.pointIntensity;
      }
      skyMat.map?.dispose();
      skyMat.map = makeSkyTexture(t);
      skyMat.needsUpdate = true;
      // 星点两层:轨道天穹(深空)最亮,熔火/异星偏暗,冰原中等
      const starOpacity = idx === 2 ? 0.9 : idx === 1 ? 0.45 : 0.3;
      (starLayers[0].material as THREE.PointsMaterial).opacity = starOpacity * 0.8;
      (starLayers[1].material as THREE.PointsMaterial).opacity = starOpacity;
      floorMat.color.setHex(t.floor);
      gridMat.color.setHex(t.grid[0]);
      wallMat.color.setHex(t.wall);
      glowMat.color.setHex(t.glow);
      padMat.color.setHex(t.glow);
      cornerMat.color.setHex(t.glow);
      coverMat.color.setHex(t.cover);
      coverTopMat.color.setHex(t.coverTop);
      decorGroups.forEach((g, i) => (g.visible = i === idx));

      // ---- 布局应用 ----
      for (const child of [...coverGroup.children]) {
        coverGroup.remove(child);
        const mesh = child as THREE.Mesh;
        mesh.geometry?.dispose();
      }
      obstacles.length = wallObstacleCount;
      collidables.length = wallCollidableCount;

      const layout = COVER_LAYOUTS[idx];
      arena.layoutName = layout.name;
      for (const [cx, cz, sx, sz, ch] of layout.covers) {
        const geo = new THREE.BoxGeometry(sx, ch, sz);
        const mesh = new THREE.Mesh(geo, coverMat);
        mesh.position.set(cx, ch / 2, cz);
        coverGroup.add(mesh);
        collidables.push(mesh);

        const topGeo = new THREE.BoxGeometry(sx * 0.96, 0.05, sz * 0.96);
        const top = new THREE.Mesh(topGeo, coverTopMat);
        top.position.set(cx, ch + 0.026, cz);
        coverGroup.add(top);

        obstacles.push({
          minX: cx - sx / 2,
          maxX: cx + sx / 2,
          minZ: cz - sz / 2,
          maxZ: cz + sz / 2,
          height: ch,
        });
      }
    },
  };

  arena.setLayout(0);
  return arena;
}

/** 两层星点(密小 + 疏大),各主题通过透明度控制亮度。 */
function buildStarLayers(scene: THREE.Scene): THREE.Points[] {
  const defs: [number, number, number][] = [
    [900, 1.4, 0.55],
    [140, 2.6, 0.7],
  ];
  return defs.map(([count, size, opacity]) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(starPositions(count, 140), 3));
    const mat = new THREE.PointsMaterial({
      color: 0xcfe7ef,
      size,
      sizeAttenuation: false,
      transparent: true,
      opacity,
      fog: false,
      depthWrite: false,
    });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);
    return pts;
  });
}

/** 网格线(用 LineSegments 以便整体换色)。 */
function buildGridLines(
  size: number,
  divisions: number,
  mat: THREE.LineBasicMaterial
): THREE.LineSegments {
  const pts: number[] = [];
  const half = size / 2;
  for (let i = 0; i <= divisions; i++) {
    const p = -half + (i / divisions) * size;
    pts.push(-half, 0, p, half, 0, p);
    pts.push(p, 0, -half, p, 0, half);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return new THREE.LineSegments(geo, mat);
}

/** 主题天幕:竖向渐变 + 星云斑(程序 Canvas,不受雾影响)。 */
function makeSkyTexture(t: (typeof THEMES)[number]): THREE.CanvasTexture {
  const cv = document.createElement('canvas');
  cv.width = 1024;
  cv.height = 512;
  const ctx = cv.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, t.skyTop);
  grad.addColorStop(0.5, t.skyMid);
  grad.addColorStop(1, t.skyBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);
  for (const [nx, ny, nr, a] of [
    [220, 170, 200, 0.14],
    [720, 120, 250, 0.12],
    [480, 300, 170, 0.1],
  ] as const) {
    const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(nx - nr, ny - nr, nr * 2, nr * 2);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 球面随机星点(偏上半球)。 */
function starPositions(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const y = Math.random() * 0.95 + 0.02;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

/** 确定性伪随机(远景摆放)。 */
function seededRand(seed0: number): () => number {
  let seed = seed0;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** 主题 0:熔火船坞 — 熔岩槽发光面 + 场外烟囱塔群 + 火星上升。 */
function buildForgeDecor(g: THREE.Group): void {
  const rand = seededRand(7);
  // 场外烟囱/厂房剪影 + 发光窗带
  const towerMat = new THREE.MeshBasicMaterial({ color: 0x1a0d08 });
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6a2a });
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2 + rand() * 0.4;
    const dist = 58 + rand() * 50;
    const w = 5 + rand() * 9;
    const h = 12 + rand() * 30;
    const tx = Math.cos(angle) * dist;
    const tz = Math.sin(angle) * dist;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), towerMat);
    tower.position.set(tx, h / 2 - 2, tz);
    g.add(tower);
    // 烟囱顶的炉口光
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.5, 0.6, w * 0.5), emberMat);
    cap.position.set(tx, h - 1.6, tz);
    g.add(cap);
  }
  // 场内熔岩槽(贴地发光条,无碰撞,避开掩体与出生通道)
  const lavaMat = new THREE.MeshBasicMaterial({
    color: 0xff5a1f,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  for (const [lx, lz, sx, sz] of [
    [-14, -3.5, 5, 0.5],
    [14, 3.5, 5, 0.5],
    [-3.5, -15.5, 0.5, 4],
    [3.5, 15.5, 0.5, 4],
    [-14, 10, 4, 0.5],
    [14, -10, 4, 0.5],
  ] as const) {
    const lava = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.06, sz), lavaMat);
    lava.position.set(lx, 0.05, lz);
    g.add(lava);
  }
  // 上升火星(动态元素)
  const emberGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(60 * 3);
  for (let i = 0; i < 60; i++) {
    pos[i * 3] = (rand() - 0.5) * 40;
    pos[i * 3 + 1] = rand() * 8;
    pos[i * 3 + 2] = (rand() - 0.5) * 40;
  }
  emberGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const emberPts = new THREE.Points(
    emberGeo,
    new THREE.PointsMaterial({
      color: 0xffa050,
      size: 0.12,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  g.add(emberPts);
  // 火星缓慢上升循环(仅主题可见时更新)
  const animate = (): void => {
    if (g.visible) {
      const arr = emberGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < 60; i++) {
        arr[i * 3 + 1] += 0.016 * (0.8 + (i % 5) * 0.25);
        if (arr[i * 3 + 1] > 9) arr[i * 3 + 1] = 0;
      }
      emberGeo.attributes.position.needsUpdate = true;
    }
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

/** 主题 1:冰晶裂原 — 场外冰山群 + 场内大晶簇 + 风雪粒子。 */
function buildIceDecor(g: THREE.Group): void {
  const rand = seededRand(13);
  // 场外冰山(锥体剪影)
  const bergMat = new THREE.MeshBasicMaterial({ color: 0x16303f });
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + rand() * 0.5;
    const dist = 62 + rand() * 48;
    const r = 8 + rand() * 16;
    const h = 10 + rand() * 26;
    const berg = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), bergMat);
    berg.position.set(
      Math.cos(angle) * dist,
      h / 2 - 3,
      Math.sin(angle) * dist
    );
    berg.rotation.y = rand() * Math.PI;
    g.add(berg);
  }
  // 场内晶簇(角上的发光四面体组,低于视线、不挡枪线)
  const iceMat = new THREE.MeshStandardMaterial({
    color: 0x9fe8ff,
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.85,
    emissive: 0x2a6f8f,
    emissiveIntensity: 0.6,
  });
  for (const [cx, cz] of [
    [-16.5, -16.5],
    [16.5, -16.5],
    [-16.5, 16.5],
    [16.5, 16.5],
  ] as const) {
    const cluster = new THREE.Group();
    for (let k = 0; k < 3; k++) {
      const h = 0.8 + rand() * 1.4;
      const shard = new THREE.Mesh(new THREE.ConeGeometry(0.35 + rand() * 0.3, h, 4), iceMat);
      shard.position.set((rand() - 0.5) * 1.4, h / 2, (rand() - 0.5) * 1.4);
      shard.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
      cluster.add(shard);
    }
    cluster.position.set(cx, 0, cz);
    g.add(cluster);
  }
  // 风雪(动态:横向飘移 + 循环)
  const snowGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(140 * 3);
  for (let i = 0; i < 140; i++) {
    pos[i * 3] = (rand() - 0.5) * 44;
    pos[i * 3 + 1] = rand() * 9;
    pos[i * 3 + 2] = (rand() - 0.5) * 44;
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const snow = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({
      color: 0xdff4ff,
      size: 0.1,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    })
  );
  g.add(snow);
  const animate = (): void => {
    if (g.visible) {
      const arr = snowGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < 140; i++) {
        arr[i * 3] += 0.05 + (i % 7) * 0.01;
        arr[i * 3 + 1] -= 0.012;
        if (arr[i * 3] > 22) arr[i * 3] = -22;
        if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 9;
      }
      snowGeo.attributes.position.needsUpdate = true;
    }
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

/** 主题 2:轨道天穹 — 巨型行星+大气光晕 + 行星环 + 舱外漂浮卫星碎片。 */
function buildOrbitDecor(g: THREE.Group): void {
  // 巨大行星(地平线上方)+ 光晕 + 行星环
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(34, 28, 20),
    new THREE.MeshBasicMaterial({ color: 0x1b2a55, fog: false })
  );
  planet.position.set(0, 26, -110);
  g.add(planet);
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(36.5, 28, 20),
    new THREE.MeshBasicMaterial({
      color: 0x5a7fd8,
      transparent: true,
      opacity: 0.22,
      side: THREE.BackSide,
      fog: false,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  halo.position.copy(planet.position);
  g.add(halo);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(52, 1.2, 8, 90),
    new THREE.MeshBasicMaterial({
      color: 0x8a6fff,
      transparent: true,
      opacity: 0.5,
      fog: false,
    })
  );
  ring.position.copy(planet.position);
  ring.rotation.set(1.35, 0.2, 0.3);
  g.add(ring);

  // 卫星碎片(动态:缓慢绕场旋转的剪影)
  const fragMat = new THREE.MeshBasicMaterial({ color: 0x232a4a });
  const frags: THREE.Mesh[] = [];
  const rand = seededRand(23);
  for (let i = 0; i < 8; i++) {
    const s = 1.5 + rand() * 3;
    const frag = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.4, s * 0.7), fragMat);
    const angle = (i / 8) * Math.PI * 2;
    frag.userData = { angle, dist: 70 + rand() * 30, y: 12 + rand() * 26 };
    g.add(frag);
    frags.push(frag);
  }
  let t = 0;
  const animate = (): void => {
    if (g.visible) {
      t += 0.004;
      for (const f of frags) {
        const { angle, dist, y } = f.userData as {
          angle: number;
          dist: number;
          y: number;
        };
        const a = angle + t;
        f.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist);
        f.rotation.y += 0.002;
      }
    }
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

/** 主题 3:异星遗迹 — 场外巨柱遗迹群 + 场内发光孢子植物 + 飘浮孢子。 */
function buildAlienDecor(g: THREE.Group): void {
  const rand = seededRand(31);
  // 场外巨型遗迹方尖柱(剪影,顶部发光)
  const stoneMat = new THREE.MeshBasicMaterial({ color: 0x0d1f14 });
  const runeMat = new THREE.MeshBasicMaterial({ color: 0x54ff9f });
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + rand() * 0.4;
    const dist = 60 + rand() * 45;
    const w = 3 + rand() * 5;
    const h = 14 + rand() * 30;
    const tx = Math.cos(angle) * dist;
    const tz = Math.sin(angle) * dist;
    const col = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), stoneMat);
    col.position.set(tx, h / 2 - 2, tz);
    g.add(col);
    const rune = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, 0.5, w * 1.04), runeMat);
    rune.position.set(tx, h - 3, tz);
    g.add(rune);
  }
  // 场内发光孢子植物(角落小丛,不挡枪线)
  const plantMat = new THREE.MeshStandardMaterial({
    color: 0x2c8f5a,
    emissive: 0x54ff9f,
    emissiveIntensity: 0.55,
    roughness: 0.7,
  });
  const bulbGeo = new THREE.SphereGeometry(0.28, 10, 8);
  for (const [cx, cz] of [
    [-17, -17],
    [17, -17],
    [-17, 17],
    [17, 17],
    [-17, 0],
    [17, 0],
  ] as const) {
    for (let k = 0; k < 3; k++) {
      const h = 0.6 + rand() * 1.2;
      const stalk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.09, h, 5),
        plantMat
      );
      const px = cx + (rand() - 0.5) * 1.6;
      const pz = cz + (rand() - 0.5) * 1.6;
      stalk.position.set(px, h / 2, pz);
      g.add(stalk);
      const bulb = new THREE.Mesh(bulbGeo, plantMat);
      bulb.position.set(px, h + 0.2, pz);
      g.add(bulb);
    }
  }
  // 飘浮孢子(动态:缓慢上浮 + 横向漂移循环)
  const sporeGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(80 * 3);
  for (let i = 0; i < 80; i++) {
    pos[i * 3] = (rand() - 0.5) * 42;
    pos[i * 3 + 1] = rand() * 7;
    pos[i * 3 + 2] = (rand() - 0.5) * 42;
  }
  sporeGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const spores = new THREE.Points(
    sporeGeo,
    new THREE.PointsMaterial({
      color: 0x8fffb8,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  g.add(spores);
  let t = 0;
  const animate = (): void => {
    if (g.visible) {
      t += 0.016;
      const arr = sporeGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < 80; i++) {
        arr[i * 3 + 1] += 0.008 + (i % 4) * 0.004;
        arr[i * 3] += Math.sin(t + i) * 0.004;
        if (arr[i * 3 + 1] > 7.5) arr[i * 3 + 1] = 0;
      }
      sporeGeo.attributes.position.needsUpdate = true;
    }
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}