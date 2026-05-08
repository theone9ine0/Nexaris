import { useFrame, useThree } from '@react-three/fiber';
import useTunnelStore from '../core/tunnelStore';

export default function TunnelCamera() {
  const { camera } = useThree();

  const activeTunnel = useTunnelStore(
    (state) => state.activeTunnel
  );

  useFrame(() => {
    // 🧠 ALWAYS KEEP CAMERA IN FRONT OF SCENE
    const targetZ = activeTunnel ? 8 : 8;

    camera.position.x = 0;
    camera.position.y = 0;
    camera.position.z = targetZ;

    camera.lookAt(0, 0, 0);
  });

  return null;
}
