import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { COLORS } from '../core/colorSystem';
import useTunnelStore from '../core/tunnelStore';

export default function TunnelParticles({ color = 'BLUE', position = [0, 0, -10] }) {
  const ref = useRef();

  const activeTunnel = useTunnelStore((s) => s.activeTunnel);
  const isActive = activeTunnel === color;

  // 🌌 MORE PARTICLES (density upgrade)
  const particles = useMemo(() => {
    const count = isActive ? 4000 : 2000;

    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = isActive ? 3 : 2.5;

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * (isActive ? 40 : 20);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }

    return positions;
  }, [isActive]);

  useFrame((state) => {
    if (!ref.current) return;

    const pos = ref.current.geometry.attributes.position.array;

    // 🌌 slower + longer formation when active
    const targetDepth = isActive ? -40 : -15;

    for (let i = 0; i < pos.length; i += 3) {
      pos[i + 2] += (targetDepth - pos[i + 2]) * (isActive ? 0.006 : 0.012);

      // subtle “breathing” motion
      pos[i] += Math.sin(state.clock.elapsedTime + i) * 0.0015;
    }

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
