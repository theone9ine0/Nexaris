import { useThree, useFrame } from '@react-three/fiber';
import useOSStore from '../core/osStore';

export default function CameraController() {
  const { camera } = useThree();

  const focusedGame = useOSStore(
    (state) => state.focusedGame
  );

  useFrame(() => {
    if (focusedGame) {
      camera.position.x +=
        ((focusedGame.id % 3) * 4 - 4 - camera.position.x) * 0.03;

      camera.position.y +=
        ((Math.floor(focusedGame.id / 3) * -3) - camera.position.y) * 0.03;

      camera.position.z +=
        (4 - camera.position.z) * 0.03;
    } else {
      camera.position.x +=
        (0 - camera.position.x) * 0.03;

      camera.position.y +=
        (0 - camera.position.y) * 0.03;

      camera.position.z +=
        (8 - camera.position.z) * 0.03;
    }

    camera.lookAt(0, 0, 0);
  });

  return null;
}
