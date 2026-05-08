import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Vector3 } from 'three';
import useTunnelStore from '../core/tunnelStore';

export default function TunnelCameraController() {
  const controlsRef = useRef();
  const { camera } = useThree();
  const activeTunnel = useTunnelStore((s) => s.activeTunnel);
  const activePosition = useTunnelStore((s) => s.activePosition);
  const [keys, setKeys] = useState({});

  useEffect(() => {
    const handleKeyDown = (e) => setKeys((prev) => ({ ...prev, [e.code]: true }));
    const handleKeyUp = (e) => setKeys((prev) => ({ ...prev, [e.code]: false }));

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    const speed = 100 * delta; // Increased speed for longer tunnels (100 units/second)
    const direction = new Vector3();

    if (keys.KeyW) direction.add(camera.getWorldDirection(new Vector3()));
    if (keys.KeyS) direction.add(camera.getWorldDirection(new Vector3()).negate());
    if (keys.KeyA) direction.add(new Vector3().crossVectors(camera.getWorldDirection(new Vector3()), camera.up).negate());
    if (keys.KeyD) direction.add(new Vector3().crossVectors(camera.getWorldDirection(new Vector3()), camera.up));
    if (keys.Space) direction.add(camera.up);
    if (keys.ShiftLeft || keys.ShiftRight) direction.add(camera.up.negate());

    if (direction.length() > 0) {
      direction.normalize().multiplyScalar(speed);
      camera.position.add(direction);
      if (controlsRef.current) {
        controlsRef.current.target.add(direction);
        controlsRef.current.update();
      }
    }
  });

  useEffect(() => {
    if (activeTunnel) {
      const entryX = activePosition[0];
      const entryY = activePosition[1];
      const entryZ = activePosition[2];

      camera.position.set(entryX, entryY, entryZ);

      if (controlsRef.current) {
        if (activeTunnel === 'BLUE') {
          // Vertical tunnel: look down Y axis
          controlsRef.current.target.set(entryX, entryY - 500, entryZ);
        } else {
          // Horizontal tunnel: look down Z axis
          controlsRef.current.target.set(entryX, entryY, entryZ - 500);
        }
        controlsRef.current.update();
        controlsRef.current.enabled = true;
      }
    } else {
      // Reset to default position and target for free exploration
      camera.position.set(0, 0, 8);

      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, -10);
        controlsRef.current.update();
        controlsRef.current.enabled = true;
      }
    }
  }, [activeTunnel, activePosition, camera]);

  return <OrbitControls ref={controlsRef} />;
}