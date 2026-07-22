import * as THREE from 'three';

export const CapsuleSeedShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(0x00ff88) }, // Emerald glowing seed color
    uCoreColor: { value: new THREE.Color(0xccffff) }, // Bright glowing nucleus
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    uniform vec3 uCoreColor;

    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      // Bio-luminescent organic pulse
      float pulse = 0.5 + 0.5 * sin(uTime * 3.0 + vPosition.y * 10.0);
      float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.5);

      // Core intensity gradient
      float distCenter = length(vPosition);
      float coreGlow = smoothstep(0.8, 0.0, distCenter);

      vec3 finalColor = mix(uColor, uCoreColor, coreGlow * 0.7);
      finalColor += uColor * fresnel * 1.5;
      finalColor *= (0.8 + 0.4 * pulse);

      gl_FragColor = vec4(finalColor, 0.85);
    }
  `
};
