import TunnelParticles from './TunnelParticles';
import useTunnelStore from '../core/tunnelStore';

export default function TunnelField() {
  const { activeTunnel, setActiveTunnel } = useTunnelStore();

  const tunnels = [
    { color: 'RED', position: [-5, 0, -15] },
    { color: 'PURPLE', position: [5, 0, -20] },
    { color: 'BLUE', position: [-5, -3, -25] },
    { color: 'GREEN', position: [5, 3, -30] },
  ];

  return (
    <>
      {tunnels.map((tunnel) => (
        <group key={tunnel.color}>
          <TunnelParticles color={tunnel.color} position={tunnel.position} />
          {/* Clickable halo */}
          <mesh
            position={tunnel.position}
            onPointerDown={(e) => {
              e.stopPropagation();
              console.log('Clicked tunnel:', tunnel.color);
              if (activeTunnel !== tunnel.color) {
                setActiveTunnel(tunnel.color, tunnel.position);
              }
            }}
          >
            <sphereGeometry args={[3, 32, 32]} />
            <meshBasicMaterial visible={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}
