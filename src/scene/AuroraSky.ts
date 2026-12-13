import * as THREE from 'three';
import type { AudioMetrics } from '../audio/AudioEngine';

const vertexShader = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uBass;
  uniform float uMid;
  uniform float uReveal;
  uniform float uMorph;
  uniform float uWindowView;
  uniform float uRoseIntro;

  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  // 360-degree SEAMLESS multi-scale deep-space starfield (exact integer cell wrapping around 2*PI!)
  vec3 starField(vec3 dir, float t, float cosmosBoost) {
    float az = (abs(dir.x) + abs(dir.z) > 0.0001) ? atan(dir.z, dir.x) : 0.0;
    float azNorm = fract(az / 6.2831853 + 1.0);
    float el = asin(clamp(dir.y, -1.0, 1.0));
    vec3 col = vec3(0.0);

    // Layer 1: Dense fine diamond stars (exact 720 integer azimuth cells -> zero ±PI seam!)
    vec2 uv1 = vec2(azNorm * 720.0, el * 152.0);
    vec2 id1 = floor(uv1);
    id1.x = mod(id1.x, 720.0);
    vec2 f1 = fract(uv1) - 0.5;
    float r1 = hash(id1);
    if (r1 > 0.960) {
      vec2 off = (vec2(hash(id1 + 11.3), hash(id1 + 29.7)) - 0.5) * 0.65;
      float d = length(f1 - off);
      float twinkle = 0.62 + 0.38 * sin(t * (1.6 + r1 * 3.8) + r1 * 90.0);
      float star = exp(-d * d * 270.0) * twinkle;
      vec3 tint = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.92, 0.82), hash(id1 + 71.1));
      col += tint * star * (0.88 + cosmosBoost * 0.42);
    }

    // Layer 2: Rare crisp brighter navigation stars (exact 300 integer azimuth cells -> zero ±PI seam!)
    vec2 uv2 = vec2(azNorm * 300.0, el * 63.0);
    vec2 id2 = floor(uv2);
    id2.x = mod(id2.x, 300.0);
    vec2 f2 = fract(uv2) - 0.5;
    float r2 = hash(id2 + 53.0);
    if (r2 > 0.982) {
      vec2 off = (vec2(hash(id2 + 3.1), hash(id2 + 17.9)) - 0.5) * 0.55;
      float d = length(f2 - off);
      float twinkle = 0.72 + 0.28 * sin(t * (1.2 + r2 * 2.5) + r2 * 40.0);
      float star = exp(-d * d * 165.0) * twinkle;
      vec3 tint2 = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 0.86, 0.95), hash(id2 + 19.4));
      col += tint2 * star * (1.15 + cosmosBoost * 0.35);
    }

    float lowFade = smoothstep(mix(0.03, -0.08, cosmosBoost), mix(0.22, 0.08, cosmosBoost), dir.y);
    return col * lowFade;
  }

  // 360-degree SEAMLESS alpine mountain silhouette sampled directly on continuous unit circle hDir!
  float mountainHeight(vec2 hDir) {
    float h = 0.0;
    h += noise(hDir * 2.4 + vec2(1.3, 2.7)) * 0.068;
    h += noise(hDir * 6.2 + vec2(4.7, -3.1)) * 0.026;
    h += noise(hDir * 15.0 + vec2(9.1, 6.4)) * 0.009;
    return h + 0.016;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float elev = clamp(dir.y, -0.25, 1.0);
    // Continuous 2D unit circle vector on XZ plane -> 100% immune to atan() ±PI discontinuity at ANY 360° angle!
    float hLen = length(dir.xz);
    vec2 hDir = (hLen > 0.0001) ? (dir.xz / hLen) : vec2(0.0, -1.0);
    float cosmosMode = clamp(max(uWindowView, uMorph), 0.0, 1.0);

    // 1. Deep velvet midnight / deep-space gradient -> Dreamcore Plum-Noir during Act 1 opening
    vec3 colHorizon = mix(vec3(0.028, 0.032, 0.082), vec3(0.014, 0.014, 0.044), cosmosMode);
    vec3 colMidSky  = vec3(0.009, 0.013, 0.038);
    vec3 colZenith  = vec3(0.003, 0.005, 0.016);

    vec3 roseHorizon = vec3(0.022, 0.004, 0.018);
    vec3 roseMidSky  = vec3(0.010, 0.002, 0.010);
    vec3 roseZenith  = vec3(0.003, 0.001, 0.004);

    colHorizon = mix(colHorizon, roseHorizon, uRoseIntro);
    colMidSky  = mix(colMidSky,  roseMidSky,  uRoseIntro);
    colZenith  = mix(colZenith,  roseZenith,  uRoseIntro);

    vec3 sky = mix(colHorizon, colMidSky, smoothstep(-0.04, 0.30, elev));
    sky = mix(sky, colZenith, smoothstep(0.24, 0.80, elev));

    // Seamless 360° cosmic nebula mist behind Heart & Opening view
    if (cosmosMode > 0.01) {
      float neb = fbm(hDir * 2.2 + vec2(uTime * 0.015, elev * 3.4));
      float nebMask = smoothstep(-0.12, 0.14, elev) * smoothstep(0.75, 0.12, elev);
      vec3 nebAurora = mix(vec3(0.09, 0.04, 0.18), vec3(0.03, 0.12, 0.18), neb);
      vec3 nebRose   = mix(vec3(0.04, 0.005, 0.03), vec3(0.08, 0.015, 0.06), neb);
      vec3 nebCol    = mix(nebAurora, nebRose, uRoseIntro);
      sky += nebCol * neb * nebMask * cosmosMode * mix(0.65, 0.28, uRoseIntro);
    }

    // Subtle polar twilight scatter right above ridge in Tree mode
    float horizonMist = exp(-abs(dir.y - 0.04) * 14.0) * (1.0 - cosmosMode * 0.75);
    sky += vec3(0.045, 0.065, 0.125) * horizonMist * 0.65;

    // 2. Crisp 360° seamless deep-space pinpoint stars
    sky += starField(dir, uTime, cosmosMode);

    // 3. Cinema-grade 360° SEAMLESS Silky Vertical Aurora Borealis Curtains (ZERO meridian cut!)
    if (dir.y > -0.10) {
      vec3 auroraAccum = vec3(0.0);
      float t = uTime * 0.14;
      float audioLift = 1.0 + uBass * 0.34 + uMid * 0.24;

      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float drift = t * (0.68 + fi * 0.20) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
        float cd = cos(drift);
        float sd = sin(drift);
        // Smoothly rotate hDir on the unit circle -> strictly continuous around all 360°!
        vec2 rotDir = vec2(hDir.x * cd - hDir.y * sd, hDir.x * sd + hDir.y * cd);

        // Seamless 2D periodic wave & fbm warp using continuous rotDir
        float warp = fbm(rotDir * (1.85 + fi * 0.45) + vec2(fi * 2.3 + t * 0.22, -t * 0.18));
        float wave1 = sin(rotDir.x * (2.6 + fi * 0.5) + rotDir.y * 2.1 + warp * 2.6 + fi * 1.7);
        float wave2 = cos(rotDir.y * 3.1 - rotDir.x * 1.9 - drift * 1.4);

        float elevShift = -uWindowView * 0.065 - uMorph * 0.075;
        float baseElev = 0.16 + elevShift + fi * 0.088 + wave1 * 0.078 + wave2 * 0.036;

        float dy = elev - baseElev;
        float bottomSharp = smoothstep(-0.055, 0.018, dy);
        float topTrail = exp(-max(0.0, dy) * (4.1 - fi * 0.45));
        float curtainShape = bottomSharp * topTrail;

        // Vertical silk aurora rays sampled continuously on the unit circle (zero vertical seam!)
        vec2 rayCoord = rotDir * (7.2 + fi * 2.6) + vec2(warp * 2.1, -t * 0.32);
        float fineRays = 0.35 + 0.65 * pow(max(noise(rayCoord + vec2(0.0, elev * 1.6)), 0.0001), 1.35);
        float shimmer = 0.74 + 0.26 * sin((rotDir.x * 10.0 + rotDir.y * 8.0) + warp * 4.0 + uTime * 0.9);

        float rayHeight = clamp(dy * 2.85, 0.0, 1.0);
        vec3 cEmeraldCyan = vec3(0.18, 0.95, 0.84);
        vec3 cIceBlue     = vec3(0.32, 0.72, 0.98);
        vec3 cLavender    = vec3(0.76, 0.48, 0.98);
        vec3 cRoseVeil    = vec3(0.98, 0.44, 0.76);

        float roseBias = uMorph * 0.30 + uWindowView * 0.16;
        vec3 curtainCol = mix(cEmeraldCyan, cIceBlue, smoothstep(0.0, 0.30, rayHeight));
        curtainCol = mix(curtainCol, cLavender, smoothstep(0.22, 0.60, rayHeight + roseBias * 0.4));
        curtainCol = mix(curtainCol, cRoseVeil, smoothstep(0.50, 0.95, rayHeight + roseBias));

        float skyMask = smoothstep(mix(0.02, -0.06, cosmosMode), 0.14, elev) * smoothstep(0.92, 0.45, elev);
        float windowBoost = 1.0 + uWindowView * 0.32;
        auroraAccum += curtainCol * curtainShape * fineRays * shimmer * skyMask * (0.50 - fi * 0.075) * windowBoost;
      }

      vec3 filmicAurora = auroraAccum * audioLift * (0.48 + 0.52 * uReveal) * (1.0 - uRoseIntro * 0.92);
      filmicAurora = filmicAurora / (1.0 + filmicAurora * 0.46);
      sky += filmicAurora;
    }

    // 4. 360° Seamless Distant Nordic Alpine Ridge
    float mountainVisibility = (1.0 - smoothstep(0.12, 0.78, uMorph)) * (1.0 - smoothstep(0.1, 0.9, uWindowView));
    if (mountainVisibility > 0.005) {
      float ridgeH = mountainHeight(hDir);
      float mountainMask = smoothstep(ridgeH + 0.004, ridgeH - 0.003, dir.y) * mountainVisibility;
      if (mountainMask > 0.001) {
        float ridgeRim = smoothstep(0.018, 0.0, abs(dir.y - ridgeH)) * 0.16;
        vec3 mountainCol = vec3(0.008, 0.011, 0.028) + vec3(0.14, 0.28, 0.42) * ridgeRim;
        sky = mix(sky, mountainCol, mountainMask);
      }
    }

    gl_FragColor = vec4(sky, 1.0);
  }
`;

export class AuroraSky {
  public readonly mesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;

  constructor() {
    const geometry = new THREE.SphereGeometry(110, 72, 48);
    this.material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uBass: { value: 0 },
        uMid: { value: 0 },
        uReveal: { value: 0.95 },
        uMorph: { value: 0 },
        uWindowView: { value: 1.0 },
        uRoseIntro: { value: 1.0 },
      },
    });
    this.mesh = new THREE.Mesh(geometry, this.material);
  }

  public update(
    elapsedTime: number,
    audio: AudioMetrics,
    reveal: number,
    morph: number,
    windowView: number,
    roseIntro = 0
  ): void {
    this.material.uniforms.uTime.value = elapsedTime;
    this.material.uniforms.uBass.value = audio.bass;
    this.material.uniforms.uMid.value = audio.mid;
    this.material.uniforms.uReveal.value = reveal;
    this.material.uniforms.uMorph.value = morph;
    this.material.uniforms.uWindowView.value = windowView;
    this.material.uniforms.uRoseIntro.value = roseIntro;
  }
}
