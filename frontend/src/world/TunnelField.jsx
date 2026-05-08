import TunnelParticles from './TunnelParticles';

export default function TunnelField() {
  return (
    <>
      <TunnelParticles color="RED" position={[-5, 0, -15]} />
      <TunnelParticles color="PURPLE" position={[5, 0, -20]} />
      <TunnelParticles color="BLUE" position={[-5, -3, -25]} />
      <TunnelParticles color="GREEN" position={[5, 3, -30]} />
    </>
  );
}
