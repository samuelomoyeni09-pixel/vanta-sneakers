"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Sparkles,
  Center,
  Float,
  useGLTF,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useInView } from "framer-motion";
import ShoeModel, { DRACO } from "@/components/ShoeModel";

// Sits inside <Suspense>, so it only runs once the shoe and lighting have loaded.
// Waits for a drawn frame, then fetches the second shoe so it never slows the first.
function Ready({ onReady }) {
  const frames = useRef(0);
  useFrame(() => {
    if (++frames.current !== 3) return;
    onReady?.();
    useGLTF.preload("/models/hightop.glb", DRACO);
  });
  return null;
}

// Shrinks the shoe when the panel is narrow, so toe and heel are never cut off.
// The still picture in Hero.jsx follows the same rule (its height is capped by the panel's width).
function Fit({ scale, children }) {
  const width = useThree((s) => s.viewport.width);
  return <group scale={scale * Math.min(1, width / 3.45)}>{children}</group>;
}

// Hero showcase: the real sneaker model, auto-framed, drag-to-rotate, with a
// cloud of volt sparkles behind it for depth.
// PERF: pauses its render loop when scrolled out of view, and dpr is capped at
// 1.5 so it stays smooth on mobile GPUs (incl. phones in desktop-site mode).
export default function Sneaker3D({ colorway, model, scale = 1.5, hide, turn = 0, onReady }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "150px 0px" });

  return (
    <div ref={ref} className="h-full w-full">
    <Canvas
      shadows
      camera={{ position: [0, 0.5, 5], fov: 40 }}
      dpr={[1, 1.5]}
      frameloop={inView ? "always" : "demand"}
    >
      <ambientLight intensity={0.75} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* White rim/back light so dark colorways (Eclipse, Apex) read against the dark panel */}
      <directionalLight position={[-5, 4, -6]} intensity={2.6} />
      <pointLight position={[-6, 2, -4]} intensity={18} color="#c6ff00" />
      <spotLight position={[4, 6, 3]} angle={0.5} penumbra={1} intensity={8} />

      <Sparkles
        count={45}
        scale={[9, 6, 5]}
        size={3}
        speed={0.4}
        opacity={0.7}
        color="#c6ff00"
      />

      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
          <Fit scale={scale}>
            {/* key: re-centre when the shoe type changes */}
            <Center key={model}>
              <group rotation-y={turn}>
                <ShoeModel model={model} colorway={colorway} hide={hide} />
              </group>
            </Center>
          </Fit>
        </Float>
        <Environment files="/hdr/city.hdr" />
        <Ready onReady={onReady} />
      </Suspense>

      <ContactShadows
        position={[0, -1.3, 0]}
        opacity={0.45}
        scale={14}
        blur={2.6}
        far={4}
        color="#000000"
      />

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        autoRotate={inView}
        autoRotateSpeed={1.2}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.9}
      />
    </Canvas>
    </div>
  );
}
