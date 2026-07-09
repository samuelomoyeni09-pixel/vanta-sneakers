"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Center } from "@react-three/drei";
import { Suspense } from "react";
import ShoeModel from "@/components/ShoeModel";

// Small, non-interactive 3D preview for product cards — same model, its colorway,
// gently auto-rotating. Kept light: no shadows, low dpr.
export default function ShoeMini({ colorway }) {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 5], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 4]} intensity={1.8} />
      <pointLight position={[-4, 1, -3]} intensity={20} color="#c6ff00" />

      <Suspense fallback={null}>
        <group scale={1.9}>
          <Center>
            <ShoeModel colorway={colorway} />
          </Center>
        </group>
        <Environment preset="city" />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        autoRotate
        autoRotateSpeed={2.2}
      />
    </Canvas>
  );
}
