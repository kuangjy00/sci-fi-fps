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
  scene.fog = new THREE.Fog(0x05070d, 16, 68);

  // ---------- 灯光 ----------
  const hemi = new THREE.HemisphereLight(0x8fb4d8, 0x0a0d14, 0.55);
  scene.add(hemi);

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

  // ---------- 地面 ----------
  const floorGeo = new THREE.PlaneGeometry(H * 2 + 2, H * 2 + 2);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x11161f,
    roughness: 0.9,
    metalness: 0.25,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const grid = new THREE.GridHelper(H * 2, 20, 0x2a6f8f, 0x16202e);
  grid.position.y = 0.02;
  scene.add(grid);

  // ---------- 天花板 ----------
  const ceilGeo = new THREE.PlaneGeometry(H * 2 + 2, H * 2 + 2);
  const ceilMat = new THREE.MeshStandardMaterial({
    color: 0x070a10,
    roughness: 1,
    metalness: 0,
  });
  const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = WALL_HEIGHT;
  scene.add(ceiling);

  // ---------- 墙壁 ----------
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x1a2230,
    roughness: 0.55,
    metalness: 0.6,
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
    color: 0x232d3d,
    roughness: 0.6,
    metalness: 0.5,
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