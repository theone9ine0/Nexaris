import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import useOSStore from '../core/osStore';

export default function PortalTunnel() {
  const meshRef = useRef();
  const enteringGame = useOSStore((s) => s.enteringGame);

  useFrame(() => {
    if (!meshRef.current) return;

    if (enteringGame) {
      meshRef.current.scale.z +=
        (10 - meshRef.current.scale.z) * 0.05;

      meshRef.current.position.z -= 0.05;
    } else {
      meshRef.current.scale.z *= 0.9;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <cylinderGeometry args={[2, 2, 20, 32, 1, true]} />

      <meshStandardMaterial
        color="#00ffff"
        wireframe
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}
