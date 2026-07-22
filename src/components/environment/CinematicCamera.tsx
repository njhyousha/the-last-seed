import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CameraMode } from '../../hooks/useSceneState';
import { SCENE1_WAYPOINTS, CAMERA_FOCUS_PRESETS } from '../../animations/cameraPaths';

interface CinematicCameraProps {
  mode: CameraMode;
}

export function CinematicCamera({ mode }: CinematicCameraProps) {
  const { camera } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 4, -10));
  const flightProgress = useRef(0);

  useFrame((_, delta) => {
    if (mode === 'cinematic') {
      // Advance slow flythrough progress along waypoints
      flightProgress.current = (flightProgress.current + delta * 0.04) % 1;
      const progress = flightProgress.current;

      const numSegments = SCENE1_WAYPOINTS.length - 1;
      const scaledProgress = progress * numSegments;
      const index = Math.floor(scaledProgress);
      const subProgress = scaledProgress - index;

      const p0 = SCENE1_WAYPOINTS[index];
      const p1 = SCENE1_WAYPOINTS[Math.min(index + 1, SCENE1_WAYPOINTS.length - 1)];

      const pos0 = new THREE.Vector3(...p0.pos);
      const pos1 = new THREE.Vector3(...p1.pos);
      const look0 = new THREE.Vector3(...p0.lookAt);
      const look1 = new THREE.Vector3(...p1.lookAt);

      // Smooth cosine interpolation between waypoints
      const smoothFactor = 0.5 - 0.5 * Math.cos(subProgress * Math.PI);
      const targetPos = new THREE.Vector3().lerpVectors(pos0, pos1, smoothFactor);
      const targetLook = new THREE.Vector3().lerpVectors(look0, look1, smoothFactor);

      camera.position.lerp(targetPos, 0.05);
      currentLookAt.current.lerp(targetLook, 0.05);
      camera.lookAt(currentLookAt.current);
    } else if (mode === 'traveler') {
      const preset = CAMERA_FOCUS_PRESETS.traveler;
      camera.position.lerp(preset.pos, 0.04);
      currentLookAt.current.lerp(preset.target, 0.04);
      camera.lookAt(currentLookAt.current);
    } else if (mode === 'capsule') {
      const preset = CAMERA_FOCUS_PRESETS.capsule;
      camera.position.lerp(preset.pos, 0.04);
      currentLookAt.current.lerp(preset.target, 0.04);
      camera.lookAt(currentLookAt.current);
    }
  });

  return (
    <>
      {mode === 'orbit' && (
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.02} // Prevent clipping under ground plane
          minDistance={3}
          maxDistance={70}
          target={[12, 8, 5]}
        />
      )}
    </>
  );
}
