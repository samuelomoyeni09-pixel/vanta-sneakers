"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";

const MODEL = "/models/shoe.glb";

// Shared sneaker model. The same .glb powers the hero and every product card;
// geometry is cached by useGLTF while each instance clones its own materials so
// it can be tinted to a different colorway. Colors lerp for a smooth swap.
export default function ShoeModel({ colorway }) {
  const { scene } = useGLTF(MODEL, true);

  // Deep-clone the scene so this instance owns its materials (geometry stays shared).
  const cloned = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((o) => {
      if (o.isMesh) {
        o.material = o.material.clone();
        o.material.metalness = 0.15;
        o.material.roughness = 0.7;
        o.material.envMapIntensity = 0.55;
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return root;
  }, [scene]);

  // Collect the tintable materials once.
  const materials = useMemo(() => {
    const list = [];
    cloned.traverse((o) => {
      if (o.isMesh && o.material?.name) list.push(o.material);
    });
    return list;
  }, [cloned]);

  // Target base color per material, rebuilt when the colorway changes.
  const targets = useMemo(() => {
    const map = {};
    materials.forEach((m) => {
      const hex = colorway[m.name];
      if (hex) map[m.uuid] = new THREE.Color(hex);
    });
    return map;
  }, [materials, colorway]);

  // Optional glow per part (colorway.emissive), e.g. volt laces/stripes on Eclipse.
  const emissives = useMemo(() => {
    const map = {};
    const em = colorway.emissive || {};
    materials.forEach((m) => {
      map[m.uuid] = new THREE.Color(em[m.name] || "#000000");
      m.emissiveIntensity = 0.9;
    });
    return map;
  }, [materials, colorway]);

  useFrame(() => {
    materials.forEach((m) => {
      const t = targets[m.uuid];
      if (t) m.color.lerp(t, 0.12);
      const e = emissives[m.uuid];
      if (e) m.emissive.lerp(e, 0.12);
    });
  });

  return <primitive object={cloned} />;
}

useGLTF.preload(MODEL, true);
