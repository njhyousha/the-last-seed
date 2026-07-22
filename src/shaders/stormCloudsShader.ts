import * as THREE from 'three';

export const StormCloudsShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uLightning: { value: 0 }, // 0 to 1 intensity during lightning
    uSkyDarkness: { value: new THREE.Color(0x0c0b10) }, // Dark storm clouds
    uSunsetOrange: { value: new THREE.Color(0xef5b25) }, // Sunset horizon backlight
    uLightningColor: { value: new THREE.Color(0xd0e8ff) }, // Blue-white electric arc flash
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vWorldPosition;

    void main() {
      vUv = uv;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPos.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform float uLightning;
    uniform vec3 uSkyDarkness;
    uniform vec3 uSunsetOrange;
    uniform vec3 uLightningColor;

    varying vec2 vUv;
    varying vec3 vWorldPosition;

    // Simple noise generator
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      vec2 shift = vec2(100.0);
      mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
      for (int i = 0; i < 4; ++i) {
        v += a * noise(p);
        p = rot * p * 2.0 + shift;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = vUv * 3.0;
      uv.x += uTime * 0.015; // Slow storm drift

      float n = fbm(uv + fbm(uv + uTime * 0.02));

      // Sunset horizon blend based on vertical position
      float horizon = smoothstep(0.0, 0.4, vUv.y);
      vec3 cloudBase = mix(uSunsetOrange * 0.8, uSkyDarkness, horizon);

      // Cloud density shading
      vec3 cloudColor = mix(cloudBase, vec3(0.02, 0.02, 0.03), n * 0.7);

      // Lightning burst illumination inside cloud crevices
      vec3 lightningGlow = uLightningColor * uLightning * (0.5 + 0.5 * n) * 3.0;

      vec3 finalColor = cloudColor + lightningGlow;
      gl_FragColor = vec4(finalColor, smoothstep(0.0, 0.2, vUv.y));
    }
  `
};
