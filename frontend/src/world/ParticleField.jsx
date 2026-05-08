import { useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

export default function ParticleField({ color = '#ffffff' }) {
  const points = useRef();

  const particles = useMemo(() => {
    const count = 2000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20;
    }

    return positions;
  }, []);

  useFrame((state) => {
    if (!points.current) return;

    points.current.rotation.y += 0.001;

    const time = state.clock.elapsedTime;

    const pos = points.current.geometry.attributes.position.array;

    for (let i = 0; i < pos.length; i += 3) {
      pos[i + 1] += Math.sin(time + pos[i]) * 0.002;
    }

    points.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={particles}
          count={particles.length / 3}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color={color}
        size={0.05}
        transparent
        opacity={0.8}
      />
    </points>
  );
}
