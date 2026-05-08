import { Float, Text } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

import useOSStore from '../core/osStore';
export default function GameCard({ game, position }) {
  const ref = useRef();

  const {
    focusedGame,
    hoveredGame,
    setFocusedGame,
    setHoveredGame,
  } = useOSStore();

  const isHovered =
    hoveredGame?.id === game.id;

  const isFocused =
    focusedGame?.id === game.id;

  useFrame(() => {
    if (!ref.current) return;

    ref.current.scale.x +=
      ((isHovered ? 1.1 : 1) - ref.current.scale.x) * 0.1;

    ref.current.scale.y +=
      ((isHovered ? 1.1 : 1) - ref.current.scale.y) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={1}>
      <mesh
        ref={ref}
        position={position}
        onPointerOver={() => setHoveredGame(game)}
        onPointerOut={() => setHoveredGame(null)}
        onClick={() => setFocusedGame(game)}
      >
        <boxGeometry args={[2.5, 1.5, 0.1]} />

        <meshStandardMaterial
          color={isFocused ? '#ffffff' : '#111111'}
          emissive={game.color}
          emissiveIntensity={isHovered ? 2 : 1}
        />

        <Text
          position={[0, 0, 0.08]}
          fontSize={0.2}
          color={isFocused ? 'black' : 'white'}
          anchorX="center"
          anchorY="middle"
          maxWidth={2}
        >
          {game.title}
        </Text>
      </mesh>
    </Float>
  );
}
