import { useRef, Suspense, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Box, Cone, Html } from "@react-three/drei";

// A simple Canvas Loader
const CanvasLoader = () => (
  <Html center>
    <div className="flex justify-center items-center">
      <div className="canvas-loader" />
    </div>
  </Html>
);

const VideoEditorLaptop = ({ isMobile }) => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle floating animation to mimic the original PC float but smoother
      groupRef.current.position.y = (isMobile ? -2.8 : -1.8) + Math.sin(t * 1.5) * 0.1;
      groupRef.current.rotation.y = -0.1 + Math.sin(t * 0.5) * 0.05;
    }
  });

  return (
    <group 
      ref={groupRef}
      scale={isMobile ? 0.75 : 1.1} 
      position={isMobile ? [0, -2.8, -2.2] : [0, -1.8, -1.5]}
      rotation={[0, -0.1, -0.1]}
    >
      {/* Aesthetic Studio Lighting specifically for the laptop */}
      <hemisphereLight intensity={1.5} groundColor="#000000" />
      <directionalLight position={[5, 10, 5]} intensity={2} color="#ffffff" castShadow />
      <pointLight position={[-5, 5, -5]} intensity={2} color="#ec4899" />
      <pointLight position={[5, -5, 5]} intensity={2} color="#a855f7" />

      {/* ─── Laptop Base ─── */}
      <group position={[0, 0, 1.5]}>
        {/* Aluminum Chassis */}
        <RoundedBox args={[5.2, 0.15, 3.6]} radius={0.05} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
        </RoundedBox>
        {/* Dark Keyboard Area */}
        <RoundedBox args={[4.6, 0.06, 1.8]} radius={0.02} position={[0, 0.08, -0.5]}>
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.8} />
        </RoundedBox>
        {/* Glass Trackpad */}
        <RoundedBox args={[1.8, 0.06, 1.0]} radius={0.02} position={[0, 0.08, 1.1]}>
          <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.4} />
        </RoundedBox>
      </group>

      {/* ─── Laptop Screen (Angled Open) ─── */}
      <group position={[0, 0.1, -0.2]} rotation={[-0.25, 0, 0]}>
        {/* Aluminum Lid */}
        <RoundedBox args={[5.2, 3.4, 0.1]} radius={0.05} smoothness={4} position={[0, 1.7, -0.05]}>
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
        </RoundedBox>
        
        {/* Display Glass Panel */}
        <Box args={[5.0, 3.2, 0.02]} position={[0, 1.7, 0.01]}>
          <meshStandardMaterial color="#0f172a" metalness={0.2} roughness={0.5} />
        </Box>

        {/* ─── Video Editing Interface on Screen ─── */}
        <group position={[0, 1.7, 0.02]}>
          {/* Main Video Viewer / Canvas */}
          <Box args={[3.2, 1.5, 0.02]} position={[0, 0.6, 0.01]}>
            <meshStandardMaterial color="#000000" />
          </Box>
          {/* Glowing Play Icon in Viewer */}
          <Cone args={[0.15, 0.3, 3]} rotation={[Math.PI / 2, 0, -Math.PI / 2]} position={[0, 0.6, 0.02]}>
            <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.6} />
          </Cone>

          {/* Timeline Software Panel Background */}
          <Box args={[4.6, 1.2, 0.02]} position={[0, -0.85, 0.01]}>
            <meshStandardMaterial color="#1e293b" />
          </Box>

          {/* Timeline Tracks */}
          <group position={[0, -0.85, 0.02]}>
            {/* Track 1 Background */}
            <Box args={[4.4, 0.15, 0.01]} position={[0, 0.35, 0]}>
              <meshStandardMaterial color="#334155" />
            </Box>
            {/* Video Clip 1 (Purple) */}
            <Box args={[1.6, 0.12, 0.02]} position={[-1.2, 0.35, 0.01]}>
              <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.4} />
            </Box>
            {/* Video Clip 2 (Pink) */}
            <Box args={[1.2, 0.12, 0.02]} position={[0.6, 0.35, 0.01]}>
              <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.4} />
            </Box>

            {/* Track 2 Background */}
            <Box args={[4.4, 0.15, 0.01]} position={[0, 0.1, 0]}>
              <meshStandardMaterial color="#334155" />
            </Box>
            {/* Video Clip 3 (Orange) */}
            <Box args={[2.2, 0.12, 0.02]} position={[-0.6, 0.1, 0.01]}>
              <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.4} />
            </Box>

            {/* Track 3 Audio Background */}
            <Box args={[4.4, 0.15, 0.01]} position={[0, -0.15, 0]}>
              <meshStandardMaterial color="#334155" />
            </Box>
            {/* Audio Clip (Cyan) */}
            <Box args={[3.2, 0.12, 0.02]} position={[-0.4, -0.15, 0.01]}>
              <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.4} />
            </Box>

            {/* Playhead (Red Scrubber Line) */}
            <group position={[0.2, 0.1, 0.03]}>
              <Box args={[0.02, 0.85, 0.01]} position={[0, 0, 0]}>
                <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.5} />
              </Box>
              <Box args={[0.1, 0.08, 0.02]} position={[0, 0.45, 0]}>
                <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.8} />
              </Box>
            </group>
          </group>

        </group>
      </group>
    </group>
  );
};

const HeroCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);
    const handleMediaQueryChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => mediaQuery.removeEventListener("change", handleMediaQueryChange);
  }, []);

  return (
    <Canvas
      frameloop='always'
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <VideoEditorLaptop isMobile={isMobile} />
      </Suspense>
    </Canvas>
  );
};

export default HeroCanvas;
