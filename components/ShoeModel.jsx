"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";

// Served from our own site (public/draco), not a third-party server.
export const DRACO = "/draco/";

// Shared sneaker loader. Any .glb can be passed via `model`; geometry is cached
// by useGLTF while each instance clones its own materials so it can be tinted to
// a different colorway (keyed by the model's material names). Colors lerp on swap.
export default function ShoeModel({ model = "/models/shoe.glb", colorway, hide = [] }) {
  const { scene } = useGLTF(model, DRACO);

  // Deep-clone the scene so this instance owns its materials (geometry stays shared).
  // Initial colors are applied here so the first render is already correct — needed
  // because off-screen cards pause their render loop (no frames to lerp on).
  const cloned = useMemo(() => {
    const root = scene.clone(true);
    const remove = [];
    root.traverse((o) => {
      if (o.isMesh) {
        // Drop unwanted parts a downloaded model may include (e.g. a ground
        // plane). REMOVE rather than hide, so <Center> doesn't count them.
        if (hide.includes(o.material?.name)) {
          remove.push(o);
          return;
        }
        o.material = o.material.clone();
        if (o.material.name === "logo2") o.material.map = null; // blank out the printed logo
        o.material.metalness = 0.15;
        o.material.roughness = 0.7;
        o.material.envMapIntensity = 0.55;
        const hex = colorway[o.material.name];
        if (hex) o.material.color.set(hex);
        o.material.emissive.set(colorway.emissive?.[o.material.name] || "#000000");
        o.material.emissiveIntensity = 0.9;
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    remove.forEach((o) => o.parent?.remove(o));
    return root;
    // colorway is read once at mount for initial colors; useFrame lerp handles later changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

useGLTF.preload("/models/shoe.glb", DRACO);
