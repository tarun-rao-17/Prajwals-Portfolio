import { useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

// ─── Stars Particle Field ──────────────────────────────────────────────────────
const StarField = () => {
  const ref = useRef();

  const sphere = useMemo(() => {
    const positions = random.inSphere(new Float32Array(5000), { radius: 1.2 });
    // Filter out NaN values
    return positions.map((v) => (isNaN(v) ? 0 : v));
  }, []);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={new Float32Array(sphere)} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#a855f7"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

// ─── Stars Background Canvas ───────────────────────────────────────────────────
const StarsCanvas = () => (
  <div className="fixed inset-0 z-[-1] w-full h-full pointer-events-none">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarField />
      </Suspense>
    </Canvas>
  </div>
);

export default StarsCanvas;
