import * as THREE from 'three';
import type { AudioMetrics } from '../audio/AudioEngine';

const groundVertexShader = /* glsl */ `
  varying vec3 vWorldPos;
  varying float vElev;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec3 pos = position;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    float dist = length(wp.xz);

    // Smooth flat frozen clearing near the tree, gently rolling snowdrifts farther out
    float driftMask = smoothstep(3.8, 16.0, dist);
    float drift = (noise(wp.xz * 0.16) * 0.85 + noise(wp.xz * 0.45) * 0.25 - 0.5) * 1.15 * driftMask;
    wp.y += drift;

    vWorldPos = wp.xyz;
    vElev = drift;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const groundFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uGrowth;
  uniform float uMorph;
  uniform float uBass;
  uniform float uGroundAlpha;

  varying vec3 vWorldPos;
  varying float vElev;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float dist = length(vWorldPos.xz);

    // Rich dark midnight snowfield with subtle moonlit alpine drift relief
    float icePatch = noise(vWorldPos.xz * 0.35) * 0.6 + noise(vWorldPos.xz * 1.1) * 0.4;
    vec3 snowDark = vec3(0.022, 0.028, 0.062);
    vec3 snowDriftTint = vec3(0.056, 0.082, 0.148);
    vec3 col = mix(snowDark, snowDriftTint, smoothstep(-0.25, 0.55, vElev) * 0.75 + icePatch * 0.25);

    // Soft natural frozen-ice reflection of the glowing tree / heart above
    float iceMirror = smoothstep(0.28, 0.76, icePatch);
    float warmCoreRefl = exp(-dist * dist * 0.075);
    float auroraSpreadRefl = exp(-dist * dist * 0.014);

    vec3 treeWarm = vec3(0.98, 0.82, 0.52); // Champagne gold fairy light bounce
    vec3 treeAurora = mix(vec3(0.20, 0.88, 0.80), vec3(0.72, 0.48, 0.96), smoothstep(1.5, 9.0, dist));
    vec3 heartAurora = mix(vec3(0.96, 0.42, 0.72), vec3(0.70, 0.46, 0.98), smoothstep(1.5, 9.0, dist));

    vec3 reflCool = mix(treeAurora, heartAurora, uMorph);
    vec3 reflWarm = mix(treeWarm, vec3(1.0, 0.68, 0.82), uMorph);

    col += reflWarm * warmCoreRefl * (0.05 + 0.14 * uGrowth) * (0.78 + 0.45 * iceMirror) * (1.0 + uBass * 0.2);
    col += reflCool * auroraSpreadRefl * (0.04 + 0.12 * uGrowth) * (0.70 + 0.55 * iceMirror);

    // Delicate breathing frost aura right under the seed before Act 2 growth
    float seedGlow = exp(-dist * dist * 0.45) * (1.0 - uGrowth) * (0.18 + 0.08 * sin(uTime * 2.4));
    col += vec3(0.45, 0.88, 0.92) * seedGlow;

    // Micro diamond snow-crystal glints (tiny realistic frost facets)
    vec2 gUv = vWorldPos.xz * 5.8;
    vec2 cell = floor(gUv);
    vec2 f = fract(gUv) - 0.5;
    float rnd = hash(cell);
    if (rnd > 0.925) {
      vec2 jitter = (vec2(hash(cell + 13.7), hash(cell + 37.9)) - 0.5) * 0.65;
      float d = length(f - jitter);
      float dotMask = smoothstep(0.085, 0.0, d);
      float glint = pow(max(0.5 + 0.5 * sin(uTime * 2.4 + rnd * 120.0), 0.0001), 6.0);
      vec3 glintCol = mix(vec3(0.82, 0.94, 1.0), vec3(1.0, 0.92, 0.78), step(0.97, rnd));
      col += glintCol * dotMask * glint * 0.85 * exp(-dist * 0.075);
    }

    // Seamless blend into the dark alpine horizon
    float edgeFade = 1.0 - smoothstep(16.0, 44.0, dist);
    gl_FragColor = vec4(col, edgeFade * uGroundAlpha);
  }
`;

const snowVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uWind;

  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;

  varying float vAlpha;
  varying float vBlur;

  void main() {
    vec3 pos = position;
    float heightSpan = 24.0;
    pos.y = mod(pos.y - uTime * aSpeed, heightSpan) - 0.5;
    pos.x += sin(uTime * 0.42 + aPhase + pos.y * 0.22) * (0.55 + uWind * 0.35);
    pos.z += cos(uTime * 0.38 + aPhase * 1.4) * 0.45;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.5, -mvPos.z);
    // Subtle optical depth-of-field: closer snowflakes become soft cinematic bokeh discs
    float nearBokeh = smoothstep(11.0, 3.2, dist);
    vBlur = nearBokeh;

    gl_PointSize = aScale * uPixelRatio * (26.0 / dist) * (1.0 + nearBokeh * 1.35);
    gl_PointSize = clamp(gl_PointSize, 1.0, 14.0);

    float yFade = smoothstep(-0.3, 1.6, pos.y) * smoothstep(23.5, 19.0, pos.y);
    vAlpha = yFade * smoothstep(42.0, 6.0, dist) * mix(0.58, 0.24, nearBokeh);
  }
`;

const snowFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vBlur;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // Crisp pinpoint when in focus, silky bokeh disc when close to lens
    float crisp = exp(-d * d * 18.0);
    float bokeh = smoothstep(0.5, 0.22, d) * 0.72;
    float shape = mix(crisp, bokeh, vBlur);
    vec3 col = mix(vec3(0.84, 0.92, 1.0), vec3(1.0, 0.98, 0.96), shape);
    gl_FragColor = vec4(col, shape * vAlpha);
  }
`;

export class SnowEnvironment {
  public readonly group = new THREE.Group();
  private readonly groundMaterial: THREE.ShaderMaterial;
  private readonly snowMaterial: THREE.ShaderMaterial;

  constructor(pixelRatio: number) {
    // 1. Subdivided gently undulating alpine snow terrain
    const groundGeo = new THREE.PlaneGeometry(92, 92, 96, 96);
    groundGeo.rotateX(-Math.PI / 2);
    this.groundMaterial = new THREE.ShaderMaterial({
      vertexShader: groundVertexShader,
      fragmentShader: groundFragmentShader,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uGrowth: { value: 0 },
        uMorph: { value: 0 },
        uBass: { value: 0 },
        uGroundAlpha: { value: 0 },
      },
    });
    const groundMesh = new THREE.Mesh(groundGeo, this.groundMaterial);
    groundMesh.position.y = -0.02;
    this.group.add(groundMesh);

    // 2. Cinematic Depth-of-Field falling snow
    const snowCount = 2200;
    const positions = new Float32Array(snowCount * 3);
    const scales = new Float32Array(snowCount);
    const speeds = new Float32Array(snowCount);
    const phases = new Float32Array(snowCount);

    for (let i = 0; i < snowCount; i++) {
      const r = Math.sqrt(Math.random()) * 25;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.random() * 24;
      positions[i * 3 + 2] = Math.sin(theta) * r;

      scales[i] = 0.55 + Math.random() * 1.45;
      speeds[i] = 0.42 + Math.random() * 0.85;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    snowGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    snowGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    snowGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.snowMaterial = new THREE.ShaderMaterial({
      vertexShader: snowVertexShader,
      fragmentShader: snowFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uWind: { value: 0 },
      },
    });

    const snowPoints = new THREE.Points(snowGeo, this.snowMaterial);
    this.group.add(snowPoints);
  }

  public setPixelRatio(pr: number): void {
    this.snowMaterial.uniforms.uPixelRatio.value = pr;
  }

  public update(elapsedTime: number, audio: AudioMetrics, growth: number, morph: number, groundAlpha = 1.0): void {
    this.groundMaterial.uniforms.uTime.value = elapsedTime;
    this.groundMaterial.uniforms.uGrowth.value = growth;
    this.groundMaterial.uniforms.uMorph.value = morph;
    this.groundMaterial.uniforms.uBass.value = audio.bass;
    this.groundMaterial.uniforms.uGroundAlpha.value = groundAlpha;

    this.snowMaterial.uniforms.uTime.value = elapsedTime;
    this.snowMaterial.uniforms.uWind.value = audio.mid;
  }
}
