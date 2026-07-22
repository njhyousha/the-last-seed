import * as THREE from 'three';

export const CrackedGroundShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uGlowColor: { value: new THREE.Color(0xff3300) }, // Orange red magma glow in deep cracks
    uAshColor: { value: new THREE.Color(0x1a1816) },  // Dark charred soil
    uCrackScale: { value: 12.0 },
    uEmissiveIntensity: { value: 0.8 },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vWorldPosition;
    varying vec3 vNormal;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPos.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uGlowColor;
    uniform vec3 uAshColor;
    uniform float uCrackScale;
    uniform float uEmissiveIntensity;

    varying vec2 vUv;
    varying vec3 vWorldPosition;
    varying vec3 vNormal;

    // Simplex noise helper functions
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    // Voronoi cell / crack noise
    float voronoiCracks(vec2 p) {
      vec2 n = floor(p);
      vec2 f = fract(p);
      float md = 8.0;
      for(int j=-1; j<=1; j++) {
        for(int i=-1; i<=1; i++) {
          vec2 g = vec2(float(i),float(j));
          vec2 o = vec2(snoise(n + g), snoise(n + g + 15.3));
          vec2 r = g + 0.5 + 0.4*sin(o*6.2831) - f;
          float d = dot(r,r);
          md = min(md, d);
        }
      }
      return sqrt(md);
    }

    void main() {
      vec2 pos = vWorldPosition.xz * 0.08;
      float cell = voronoiCracks(pos * uCrackScale);
      
      // Sharp dark fissures
      float crackMask = smoothstep(0.03, 0.18, cell);
      float fissureGlow = 1.0 - crackMask;

      // Pulse heat deep in the crevices
      float heatPulse = 0.8 + 0.2 * sin(uTime * 1.5 + vWorldPosition.x * 0.1);
      vec3 crackEmissive = uGlowColor * pow(fissureGlow, 3.0) * uEmissiveIntensity * heatPulse;

      // Charred rocky ground
      float roughnessNoise = snoise(pos * 25.0);
      vec3 rockColor = mix(uAshColor, vec3(0.08, 0.07, 0.06), roughnessNoise * 0.5 + 0.5);

      vec3 finalColor = rockColor * crackMask + crackEmissive;

      // Diffuse directional shading
      vec3 lightDir = normalize(vec3(0.5, 0.8, -0.3));
      float diff = max(dot(vNormal, lightDir), 0.2);
      finalColor *= diff;

      // Add back fissure emission
      finalColor += crackEmissive;

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};
