import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { graph, buildEdgeGeometry, NODE_COUNT } from './graphData';

const EMBER = '#D97A34';
const GRAPHITE = '#3A3F47';

interface PacketsProps {
  count?: number;
  speed?: number;
}

/** Particles travelling along random edges, like packets in a system. */
function Packets({ count = 14, speed = 0.35 }: PacketsProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const packets = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        edge: Math.floor((i * 7919 + 13) % graph.edges.length),
        t: (i / count) % 1,
        speed: speed * (0.7 + ((i * 2654435761) % 100) / 250),
        flip: i % 2 === 0,
      })),
    [count, speed],
  );

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < packets.length; i++) {
      const p = packets[i];
      p.t += p.speed * delta;
      if (p.t >= 1) {
        p.t = 0;
        p.edge = (p.edge + 1 + (i % 5)) % graph.edges.length;
      }
      const edge = graph.edges[p.edge];
      const from = graph.nodes[p.flip ? edge.b : edge.a].position;
      const to = graph.nodes[p.flip ? edge.a : edge.b].position;
      dummy.position.set(
        from[0] + (to[0] - from[0]) * p.t,
        from[1] + (to[1] - from[1]) * p.t,
        from[2] + (to[2] - from[2]) * p.t,
      );
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[0.045, 8, 8]} />
      <meshBasicMaterial color={EMBER} />
    </instancedMesh>
  );
}

interface GraphSceneProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

export default function GraphScene({ scrollProgress, reducedMotion }: GraphSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ambient = useRef(0);
  const edgeGeometry = useMemo(buildEdgeGeometry, []);
  const nodePositions = useMemo(() => {
    const arr = new Float32Array(NODE_COUNT * 3);
    graph.nodes.forEach((n, i) => arr.set(n.position, i * 3));
    return new THREE.InstancedBufferAttribute(arr, 3);
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    ambient.current += delta * 0.06;
    const damp = 1 - Math.pow(0.001, delta);

    // Ambient rotation + damped cursor parallax (~7 degrees max).
    if (!reducedMotion) {
      const targetX = state.pointer.y * -0.12;
      const targetY = state.pointer.x * 0.12;
      group.rotation.y += (ambient.current + targetY - group.rotation.y) * damp * 0.6;
      group.rotation.x += (targetX - group.rotation.x) * damp * 0.6;
    } else {
      group.rotation.y = ambient.current * 0.15;
    }

    // Recede + dolly on scroll.
    group.position.z += (scrollProgress * 4.5 - group.position.z) * damp;
    group.position.y += (scrollProgress * 1.2 - group.position.y) * damp;
  });

  const nodeOpacity = 1 - scrollProgress * 0.85;

  return (
    <group ref={groupRef}>
      <instancedMesh
        args={[undefined, undefined, NODE_COUNT]}
        frustumCulled={false}
        instanceMatrix={undefined as unknown as THREE.InstancedMesh['instanceMatrix']}
      >
        <instancedBufferAttribute attach="instanceMatrix" args={[nodePositions.array, 3]} />
        <icosahedronGeometry args={[0.09, 0]} />
        <meshStandardMaterial
          color={GRAPHITE}
          emissive={GRAPHITE}
          emissiveIntensity={0.35}
          transparent
          opacity={nodeOpacity}
        />
      </instancedMesh>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color={GRAPHITE} transparent opacity={0.45 * nodeOpacity} />
      </lineSegments>
      {!reducedMotion && <Packets />}
    </group>
  );
}
