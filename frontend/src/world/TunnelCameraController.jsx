import { useRef, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import useTunnelStore from '../core/tunnelStore';

export default function TunnelCameraController() {
  const controlsRef = useRef();
  const { camera } = useThree();
  const activeTunnel = useTunnelStore((s) => s.activeTunnel);
  const activePosition = useTunnelStore((s) => s.activePosition);

  useEffect(() => {
    if (!activeTunnel) return;

    const entryX = activePosition[0];
    const entryY = activePosition[1];
    const entryZ = activePosition[2];

    camera.position.set(entryX, entryY, entryZ);

    if (controlsRef.current) {
      controlsRef.current.target.set(entryX, entryY, entryZ - 50);
      controlsRef.current.update();
      controlsRef.current.enabled = true;
    }
  }, [activeTunnel, activePosition, camera]);

  return <OrbitControls ref={controlsRef} />;
}