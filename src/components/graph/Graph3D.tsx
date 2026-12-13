import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense } from 'react';
import GraphScene from './GraphScene';

function ScrollDolly({ scrollProgress }: { scrollProgress: number }) {
  const camera = useThree((s) => s.camera);
  useFrame((_, delta) => {
    const damp = 1 - Math.pow(0.001, delta);
    camera.position.z += (10.5 + scrollProgress * 1.6 - camera.position.z) * damp;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

interface Graph3DProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

/** Full WebGL scene — loaded lazily, only on capable desktop devices. */
export default function Graph3D({ scrollProgress, reducedMotion }: Graph3DProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 10.5], fov: 42 }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[6, 6, 8]} intensity={0.8} />
        <ScrollDolly scrollProgress={scrollProgress} />
        <GraphScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
