import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import useOSStore from '../core/osStore';

export default function Environment() {
  const lightRef = useRef();
  const environment = useOSStore((s) => s.environment);

  useFrame(() => {
    if (!lightRef.current) return;

    switch (environment) {
      case 'DARK':
        lightRef.current.color.set('#220022');
        lightRef.current.intensity = 1.5;
        break;

      case 'ARCADE':
        lightRef.current.color.set('#00ffff');
        lightRef.current.intensity = 2.5;
        break;

      case 'DREAM':
        lightRef.current.color.set('#4455ff');
        lightRef.current.intensity = 1.8;
        break;

      case 'CYBER':
        lightRef.current.color.set('#00ff88');
        lightRef.current.intensity = 2.2;
        break;

      default:
        lightRef.current.color.set('#ffffff');
        lightRef.current.intensity = 1;
    }
  });

  return (
    <pointLight ref={lightRef} position={[0, 0, 0]} />
  );
}
