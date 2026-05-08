import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

import useTunnelStore from '../core/tunnelStore';
import { COLORS } from '../core/colorSystem';

export default function ColorTunnel({
  color = 'BLUE',
  position = [0, 0, -10],
}) {
  const ref = useRef();

  const { activeTunnel, setActiveTunnel } = useTunnelStore();

  const isActive = activeTunnel === color;

  useFrame(() => {
    if (!ref.current) return;

    // smooth scale reaction
    const targetScale = isActive ? 1.6 : 1;

    ref.current.scale.x += (targetScale - ref.current.scale.x) * 0.08;
    ref.current.scale.y += (targetScale - ref.current.scale.y) * 0.08;
    ref.current.scale.z += (targetScale - ref.current.scale.z) * 0.08;

    // slow rotation for life feel
    ref.current.rotation.z += 0.0015;
  });

  return (
    <mesh
      ref={ref}
      position={position}
      onPointerDown={(e) => {
        e.stopPropagation();
        console.log('TUNNEL CLICKED:', color);
        setActiveTunnel(color);
      }}
    >
      {/* SIMPLE RAYCASTABLE GEOMETRY (IMPORTANT) */}
      <cylinderGeometry args={[2, 2, 20, 32]} />

      {/* CLEAN MATERIAL (NO BACKSIDE / NO TRANSPARENCY ISSUES) */}
      <meshStandardMaterial
        color={COLORS[color]}
        emissive={COLORS[color]}
        emissiveIntensity={isActive ? 2 : 1}
        metalness={0.2}
        roughness={0.4}
      />
    </mesh>
  );
}
