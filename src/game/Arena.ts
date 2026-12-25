import * as THREE from 'three';
import { Obstacle } from './collision';
import { ARENA_HALF, WALL_HEIGHT } from './constants';

export interface Arena {
  obstacles: Obstacle[];
  spawnPoints: THREE.Vector3[];
  collidables: THREE.Object3D[];
  /** 当前场地名称(飘字/横幅用)。 */
  layoutName: string;
  /** B4:切换掩体布局。obstacles/collidables 数组本体保持引用不变。 */
  setLayout(index: number): void;
}

/** B4:多套场地布局。x, z, sizeX, sizeZ, height;避开玩家出生点 (0,16) 附近。 */
const COVER_LAYOUTS: { name: string; covers: [number, number, number, number, number][] }[] = [
  {
    name: '经典阵',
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
    name: '交叉走廊',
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
    name: '柱阵',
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
    name: '环形堡垒',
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

export function buildArena(scene: THREE.Scene): Arena {
  const H = ARENA_HALF;
  const obstacles: Obstacle[] = [];
  const collidables: THREE.Object3D[] = [];

  scene.background = new THREE.Color(0x05070d);
  // M1:雾距放宽,让场外远景巨构可见
  scene.fog = new THREE.Fog(0x05070d, 30, 150);

  // ---------- 灯光 ----------
  const hemi = new THREE.HemisphereLight(0x8fb4d8, 0x141a26, 0.75);
  scene.add(hemi);

  // M1:定向轮廓光(冷色月光感),从东北上方扫过场地
  const rim = new THREE.DirectionalLight(0x9fc3ff, 1.1);
  rim.position.set(28, 42, -18);
  scene.add(rim);

  const lightPositions: [number, number][] = [
    [-10, -10],
    [10, -10],
    [-10, 10],
    [10, 10],
  ];
  for (const [lx, lz] of lightPositions) {
    const point = new THREE.PointLight(0x7fd4ff, 55, 34, 2);
    point.position.set(lx, 4.2, lz);
    scene.add(point);
  }

  // ---------- M1:星空穹顶 + 星云 + 远景巨构 ----------
  buildSkyBackdrop(scene);

  // ---------- 地面 ----------
  const floorGeo = new THREE.PlaneGeometry(H * 2 + 2, H * 2 + 2);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x161d29,
    roughness: 0.85,
    metalness: 0.1,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const grid = new THREE.GridHelper(H * 2, 20, 0x2a6f8f, 0x16202e);
  grid.position.y = 0.02;
  scene.add(grid);

  // M1:地面层次 — 中央着陆环 + 四角能量标点
  const padRingGeo = new THREE.RingGeometry(2.4, 2.7, 48);
  const padRingMat = new THREE.MeshBasicMaterial({
    color: 0x1fd7ff,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const padRing = new THREE.Mesh(padRingGeo, padRingMat);
  padRing.rotation.x = -Math.PI / 2;
  padRing.position.y = 0.03;
  scene.add(padRing);

  const cornerGeo = new THREE.CircleGeometry(1.1, 24);
  const cornerMat = new THREE.MeshBasicMaterial({
    color: 0x2ee6c8,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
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

  // ---------- M1:移除封闭天花板,露出星空穹顶 ----------

  // ---------- 墙壁 ----------
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x232e40,
    roughness: 0.6,
    metalness: 0.25,
  });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x1fd7ff });

  const addWall = (
    sizeX: number,
    sizeZ: number,
    x: number,
    z: number
  ): void => {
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

  // 墙面发光条
  const stripY = 3;
  const strips: [number, number, number, number][] = [
    [H * 2, 0.06, 0, -H + 0.04],
    [H * 2, 0.06, 0, H - 0.04],
    [0.06, H * 2, -H + 0.04, 0],
    [0.06, H * 2, H - 0.04, 0],
  ];
  for (const [sx, sz, sxp, szp] of strips) {
    const geo = new THREE.BoxGeometry(sx, 0.14, sz);
    const mesh = new THREE.Mesh(geo, glowMat);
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

/** M1:程序生成星空穹顶(渐变+星云天幕)、两层星点、远景巨构塔群与轨道环。 */
function buildSkyBackdrop(scene: THREE.Scene): void {
  // --- 天幕:Canvas 程序生成竖向渐变 + 星云斑,不受雾影响 ---
  const cv = document.createElement('canvas');
  cv.width = 1024;
  cv.height = 512;
  const ctx = cv.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#02030a');
  grad.addColorStop(0.45, '#070d1f');
  grad.addColorStop(0.75, '#0b1730');
  grad.addColorStop(1, '#101f3d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // 星云斑(青/紫/橙三族,低透明度加色叠加)
  const nebulae: [number, number, number, string][] = [
    [200, 180, 190, 'rgba(31, 140, 190, 0.16)'],
    [700, 130, 240, 'rgba(120, 70, 200, 0.14)'],
    [460, 300, 160, 'rgba(30, 190, 170, 0.10)'],
    [900, 320, 200, 'rgba(70, 90, 200, 0.12)'],
    [80, 380, 150, 'rgba(200, 110, 60, 0.07)'],
  ];
  for (const [nx, ny, nr, color] of nebulae) {
    const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(nx - nr, ny - nr, nr * 2, nr * 2);
  }

  const skyTex = new THREE.CanvasTexture(cv);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  const skyGeo = new THREE.SphereGeometry(150, 24, 16);
  const skyMat = new THREE.MeshBasicMaterial({
    map: skyTex,
    side: THREE.BackSide,
    fog: false,
    depthWrite: false,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  scene.add(sky);

  // --- 星点:两层(密小 + 疏大),不受雾影响 ---
  const starLayers: [number, number, number][] = [
    [900, 1.4, 0.75],
    [140, 2.6, 0.95],
  ];
  for (const [count, size, opacity] of starLayers) {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // 球面随机方向,偏向上半球
      const theta = Math.random() * Math.PI * 2;
      const y = Math.random() * 0.95 + 0.02;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      positions[i * 3] = Math.cos(theta) * r * 140;
      positions[i * 3 + 1] = y * 140;
      positions[i * 3 + 2] = Math.sin(theta) * r * 140;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xcfe7ef,
      size,
      sizeAttenuation: false,
      transparent: true,
      opacity,
      fog: false,
      depthWrite: false,
    });
    scene.add(new THREE.Points(geo, mat));
  }

  // --- 远景巨构塔群:场外环形剪影 + 发光窗带 ---
  // 用 Basic 剪影色,不依赖光照,由雾负责远近层次
  const towerMat = new THREE.MeshBasicMaterial({ color: 0x101a2c });
  const windowMatA = new THREE.MeshBasicMaterial({ color: 0x1fd7ff });
  const windowMatB = new THREE.MeshBasicMaterial({ color: 0xff8c42 });
  const towers: [number, number, number, number][] = []; // x, z, w, h
  let seed = 7;
  const rand = (): number => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + rand() * 0.3;
    const dist = 60 + rand() * 55;
    const w = 4 + rand() * 9;
    const h = 10 + rand() * 34;
    towers.push([Math.cos(angle) * dist, Math.sin(angle) * dist, w, h]);
  }
  for (const [tx, tz, w, h] of towers) {
    const geo = new THREE.BoxGeometry(w, h, w);
    const tower = new THREE.Mesh(geo, towerMat);
    tower.position.set(tx, h / 2 - 2, tz);
    scene.add(tower);

    // 发光窗带(贴在朝向场心的塔面上)
    const stripMat = rand() < 0.6 ? windowMatA : windowMatB;
    const stripGeo = new THREE.BoxGeometry(w * 0.7, 0.35, 0.1);
    const dist = Math.hypot(tx, tz) || 1;
    const sx = tx - (tx / dist) * (w / 2 + 0.08);
    const sz = tz - (tz / dist) * (w / 2 + 0.08);
    const strips = 1 + Math.floor(h / 12);
    for (let s = 0; s < strips; s++) {
      const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(sx, 1.5 + s * (h / (strips + 0.5)), sz);
      strip.lookAt(0, strip.position.y, 0);
      scene.add(strip);
    }
  }

  // --- 轨道巨环:横跨天际的紫色圆环剪影 ---
  const ringGeo = new THREE.TorusGeometry(95, 1.6, 8, 80);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x5a3fa8,
    transparent: true,
    opacity: 0.5,
    fog: false,
  });
  const megaRing = new THREE.Mesh(ringGeo, ringMat);
  megaRing.position.set(-35, 48, -80);
  megaRing.rotation.set(1.25, 0.35, 0.2);
  scene.add(megaRing);

  // --- 远方行星:低空巨型球体剪影 ---
  const planetGeo = new THREE.SphereGeometry(26, 24, 18);
  const planetMat = new THREE.MeshBasicMaterial({
    color: 0x14263f,
    fog: false,
  });
  const planet = new THREE.Mesh(planetGeo, planetMat);
  planet.position.set(85, 18, -70);
  scene.add(planet);

  const haloGeo = new THREE.SphereGeometry(27.5, 24, 18);
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0x2a5f8f,
    transparent: true,
    opacity: 0.18,
    side: THREE.BackSide,
    fog: false,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.position.copy(planet.position);
  scene.add(halo);
}