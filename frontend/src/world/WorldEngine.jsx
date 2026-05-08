import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import NeuralOrb from '../entities/NeuralOrb';
import TunnelField from './TunnelField';
import TunnelCamera from './TunnelCamera';

export default function WorldEngine() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{
        width: '100vw',
        height: '100vh',
        touchAction: 'none', // 🚨 critical for mobile input
        background: '#000000',
      }}
      onPointerMissed={() => console.log('missed click')}
    >
      {/* LIGHTING */}
      <ambientLight intensity={1} />
      <pointLight position={[5, 5, 5]} intensity={2} />

      {/* 🧪 CLICK TEST OBJECT (DO NOT REMOVE YET) */}
      <mesh
        position={[0, 0, 0]}
        onPointerDown={(e) => {
          e.stopPropagation();
          alert('CUBE CLICK WORKS');
          console.log('CUBE CLICKED');
        }}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="hotpink" />
      </mesh>

      {/* SYSTEM ENTITIES */}
      <NeuralOrb />
      <TunnelField />
      <TunnelCamera />

      {/* CONTROLS */}
      <OrbitControls />
    </Canvas>
  );
}
