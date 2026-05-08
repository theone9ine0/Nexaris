import { Sphere, Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

import useTunnelStore from '../core/tunnelStore';
import { COLORS } from '../core/colorSystem';

export default function NeuralOrb() {
  const meshRef = useRef();
  const materialRef = useRef();

  const activeTunnel = useTunnelStore(
    (state) => state.activeTunnel
  );

  useFrame(() => {
    if (!meshRef.current || !materialRef.current) return;

    // 🎯 smooth scaling reaction to tunnel selection
    const targetScale = activeTunnel ? 1.4 : 1;

    meshRef.current.scale.x +=
      (targetScale - meshRef.current.scale.x) * 0.05;

    meshRef.current.scale.y +=
      (targetScale - meshRef.current.scale.y) * 0.05;

    meshRef.current.scale.z +=
      (targetScale - meshRef.current.scale.z) * 0.05;

    // 🎨 safe emissive color update
    const targetColor = activeTunnel
      ? COLORS[activeTunnel]
      : '#66ccff';

    materialRef.current.emissive = new THREE.Color(targetColor);
  });

  return (
    <Float speed={2} rotationIntensity={2}>
      <Sphere
        ref={meshRef}
        args={[1, 32, 32]}
        // 🚨 CRITICAL: prevents orb from blocking tunnel clicks
        raycast={() => null}
      >
        <meshStandardMaterial
          ref={materialRef}
          color="#66ccff"
          emissive="#2288ff"
          emissiveIntensity={1.5}
        />
      </Sphere>
    </Float>
  );
}
