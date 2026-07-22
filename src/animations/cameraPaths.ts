import * as THREE from 'three';

export interface CameraWaypoint {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

export const SCENE1_WAYPOINTS: CameraWaypoint[] = [
  // Start: Sweeping high overview of the broken skyline and dark storm clouds
  { pos: [-35, 28, 45], lookAt: [0, 4, -10] },
  // Pass low between ruined skyscraper towers over cracked ground
  { pos: [-15, 12, 20], lookAt: [5, 6, 0] },
  // Glide over burned skeletal trees
  { pos: [2, 7, 18], lookAt: [12, 8, 5] },
  // Rise towards traveler on the cliff ridge holding the glowing Last Seed
  { pos: [18, 11, 14], lookAt: [12, 9.2, 5.2] },
  // Close cinematic framing of the glowing emerald capsule in traveler's hands
  { pos: [13.8, 9.8, 8.2], lookAt: [12, 9.4, 5.3] },
];

export const CAMERA_FOCUS_PRESETS = {
  traveler: {
    pos: new THREE.Vector3(15, 9.8, 10.5),
    target: new THREE.Vector3(12, 8.5, 5),
  },
  capsule: {
    pos: new THREE.Vector3(13.2, 9.6, 7.2),
    target: new THREE.Vector3(12, 9.4, 5.3),
  },
  cityOverview: {
    pos: new THREE.Vector3(-25, 22, 35),
    target: new THREE.Vector3(-5, 5, -10),
  },
};
