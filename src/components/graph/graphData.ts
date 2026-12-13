import * as THREE from 'three';

export interface GraphNode {
  position: [number, number, number];
}

export interface GraphEdge {
  a: number;
  b: number;
}

/**
 * Deterministic (seeded) loose 3D cluster of nodes with short edges
 * between near neighbours. Same shape drives the 3D scene and the 2D fallback.
 */
export function buildGraph(
  count: number,
  radius: number,
  seed = 7,
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  const nodes: GraphNode[] = [];
  // Fibonacci sphere for even base distribution, jittered for a loose cluster.
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = 0.72 + rand() * 0.56;
    nodes.push({
      position: [
        Math.cos(theta) * r * radius * jitter,
        y * radius * jitter,
        Math.sin(theta) * r * radius * jitter,
      ],
    });
  }

  const edges: GraphEdge[] = [];
  const maxDist = radius * 0.62;
  for (let i = 0; i < count; i++) {
    const dists: { j: number; d: number }[] = [];
    for (let j = i + 1; j < count; j++) {
      const a = nodes[i].position;
      const b = nodes[j].position;
      const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      if (d < maxDist) dists.push({ j, d });
    }
    dists.sort((p, q) => p.d - q.d);
    for (const { j } of dists.slice(0, 2)) {
      if (!edges.some((e) => (e.a === j && e.b === i) || (e.a === i && e.b === j))) {
        edges.push({ a: i, b: j });
      }
    }
  }

  return { nodes, edges };
}

export const NODE_COUNT = 52;
export const NODE_RADIUS = 3.1;

/** Shared graph used by both the WebGL scene and the 2D fallback. */
export const graph = buildGraph(NODE_COUNT, NODE_RADIUS);

/** Prebuilt line geometry for the 3D edges. */
export function buildEdgeGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(graph.edges.length * 6);
  graph.edges.forEach((e, i) => {
    positions.set([...graph.nodes[e.a].position, ...graph.nodes[e.b].position], i * 6);
  });
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geo;
}

/** Prebuilt positions attribute for instanced node meshes. */
export function buildNodePositions(): THREE.InstancedBufferAttribute {
  const arr = new Float32Array(NODE_COUNT * 3);
  graph.nodes.forEach((n, i) => arr.set(n.position, i * 3));
  return new THREE.InstancedBufferAttribute(arr, 3);
}
