"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Center } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useInView } from "framer-motion";
import ShoeModel from "@/components/ShoeModel";

// Small, non-interactive 3D preview for product cards.
// PERF: the render loop runs only while the card is on screen (frameloop
// "always" in view, "demand" out of view = frozen last frame, ~0 GPU). dpr is
// capped so 4 card canvases don't overwhelm a mobile GPU (desktop-mode phones).
export default function ShoeMini({ colorway, model, scale = 1.9, hide, turn = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "200px 0px" });

  return (
    <div ref={ref} className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 40 }}
        dpr={1}
        frameloop={inView ? "always" : "demand"}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} />
        <pointLight position={[-4, 1, -3]} intensity={20} color="#c6ff00" />

        <Suspense fallback={null}>
          <group scale={scale}>
            <Center key={model}>
              <group rotation-y={turn}>
                <ShoeModel model={model} colorway={colorway} hide={hide} />
              </group>
            </Center>
          </group>
          <Environment files="/hdr/city.hdr" />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
          autoRotate={inView}
          autoRotateSpeed={2.2}
        />
      </Canvas>
    </div>
  );
}
