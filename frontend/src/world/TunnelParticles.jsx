import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { COLORS } from '../core/colorSystem';
import useTunnelStore from '../core/tunnelStore';
import { useThree } from '@react-three/fiber';

function createParticlePositions(color) {
  const count = 4000;
  const positions = new Float32Array(count * 3);

  const isVertical = color === 'BLUE'; // Make BLUE tunnel vertical

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const radius = 20 + Math.random() * 10;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const z = (Math.random() - 0.5) * 1000;

    if (isVertical) {
      // Swap y and z for vertical tunnel
      positions[i * 3] = x;
      positions[i * 3 + 1] = z; // y becomes the long axis
      positions[i * 3 + 2] = y;
    } else {
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
  }

  return positions;
}

export default function TunnelParticles({ color = 'BLUE', position = [0, 0, -10] }) {
  const ref = useRef();
  const targetPositionsRef = useRef(createParticlePositions());
  const { camera } = useThree();

  const activeTunnel = useTunnelStore((s) => s.activeTunnel);
  const activePosition = useTunnelStore((s) => s.activePosition);
  const isActive = activeTunnel === color;

  // 🌌 FIXED PARTICLE COUNT (to avoid buffer resize errors)
  const particles = useMemo(() => createParticlePositions(color), [color]); // No dependency, create once

  useFrame((state) => {
    if (!ref.current) return;

    const pos = ref.current.geometry.attributes.position.array;
    const count = pos.length / 3;

    // Update target positions
    if (isActive) {
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(2 * Math.random() - 1); // polar angle
        const theta = Math.random() * Math.PI * 2; // azimuthal angle
        const radius = 20 + Math.random() * 10;
        const x = camera.position.x + radius * Math.sin(phi) * Math.cos(theta);
        const y = camera.position.y + radius * Math.sin(phi) * Math.sin(theta);
        const z = camera.position.z + radius * Math.cos(phi);
        targetPositionsRef.current[i * 3] = x;
        targetPositionsRef.current[i * 3 + 1] = y;
        targetPositionsRef.current[i * 3 + 2] = z;
      }
    } else {
      // Reset to original tunnel positions
      const original = createParticlePositions(color);
      for (let i = 0; i < pos.length; i++) {
        targetPositionsRef.current[i] = original[i] + position[0]; // Offset by tunnel position
      }
    }

    // Animate particles towards target positions
    for (let i = 0; i < pos.length; i++) {
      pos[i] += (targetPositionsRef.current[i] - pos[i]) * (isActive ? 0.02 : 0.01);
    }

    ref.current.rotation.z = state.clock.elapsedTime * (isActive ? 0.18 : 0.05);
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points position={position} ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={particles}
          count={particles.length / 3}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color={COLORS[color]}
        size={0.06}
        transparent
        opacity={isActive ? 0.95 : 0.6}
      />
    </points>
  );
}
