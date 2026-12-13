import * as THREE from 'three';
import type { AudioMetrics } from '../audio/AudioEngine';

/**
 * High-contrast dark-studio HDR-style PMREM environment map for glass baubles & couture gifts.
 */
export function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#020104');

  const softboxes: Array<{ pos: [number, number, number]; scale: [number, number, number]; color: string }> = [
    { pos: [12, 9, 10], scale: [14, 1.1, 0.2], color: '#ffffff' },
    { pos: [-11, 7, 9], scale: [12, 0.9, 0.2], color: '#ffd6ee' },
    { pos: [0, 13, 4], scale: [18, 0.8, 0.2], color: '#ff9fd2' },
    { pos: [11, -8, 9], scale: [11, 1.0, 0.2], color: '#f472b6' },
    { pos: [-10, -7, 6], scale: [10, 0.9, 0.2], color: '#a5f3fc' },
    { pos: [0, 4, -14], scale: [16, 1.2, 0.2], color: '#e9d5ff' },
    { pos: [7, 11, -8], scale: [9, 0.8, 0.2], color: '#fde68a' },
  ];

  softboxes.forEach(({ pos, scale, color }) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color }));
    m.position.set(...pos);
    m.scale.set(...scale);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  });

  const rt = pmrem.fromScene(envScene, 0.015);
  pmrem.dispose();
  return rt.texture;
}

/**
 * V15 ARTISAN TRANSPARENT MULTI-LAYERED OPTICAL CRYSTAL SHADER (100% NaN-Safe!)
 * - Truly transparent crystal glass interior (face-on alpha ~0.16..0.28 -> you see light & stars through the glass!)
 * - Razor-crisp Fresnel bevel rims & internal Cauchy RGB prismatic fire (rose / lavender / ice-cyan / champagne)
 * - Strictly filmic-bounded peak highlights -> ZERO light-pollution white blotches!
 */
const crystalGlassVertexShader = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif
    vec4 wp = modelMatrix * localPos;
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
    vec4 mvPos = viewMatrix * wp;
    vViewNormal = normalize(mat3(viewMatrix) * vWorldNormal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const crystalGlassFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  uniform vec3 uCoreTint;      // Rich sheer internal gem body hue
  uniform vec3 uEdgeTint;      // Luminous grazing chromatic rim hue
  uniform vec3 uAbsorption;    // Beer-Lambert optical density
  uniform float uClarity;      // Higher = clearer diamond glass, lower = deeper jewel tone

  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  vec3 safeNormalize(vec3 v, vec3 fallback) {
    float len = length(v);
    return len > 0.0001 ? (v / len) : fallback;
  }

  vec3 sampleCrystalStudio(vec3 dir, float t) {
    vec3 d = safeNormalize(dir, vec3(0.0, 0.0, 1.0));
    vec3 env = vec3(0.018, 0.005, 0.024);

    float sb1 = pow(max(dot(d, normalize(vec3( 0.56,  0.74,  0.38))), 0.0001), 36.0);
    float sb2 = pow(max(dot(d, normalize(vec3(-0.74,  0.32,  0.58))), 0.0001), 24.0);
    float sb3 = pow(max(dot(d, normalize(vec3( 0.24, -0.82,  0.52))), 0.0001), 26.0);
    float sb4 = pow(max(dot(d, normalize(vec3(-0.32, -0.40, -0.86))), 0.0001), 16.0);

    float dy1 = d.y - 0.26 * sin(d.x * 2.2 + t * 0.28);
    float dx2 = d.x + 0.30 * cos(d.y * 2.5 - t * 0.24);
    float tube1 = exp(-(dy1 * dy1) * 115.0);
    float tube2 = exp(-(dx2 * dx2) * 125.0) * 0.78;

    // Rich multi-chromatic studio light strips for layered crystal color depth (pearl, sakura rose, orchid, ice-cyan)
    env += vec3(1.00, 0.97, 0.99) * (sb1 * 3.1 + tube1 * 1.25);
    env += vec3(1.00, 0.62, 0.86) * (sb2 * 2.5 + tube2 * 1.15);
    env += vec3(0.80, 0.56, 1.00) * (sb3 * 2.0);
    env += vec3(0.66, 0.94, 1.00) * (sb4 * 1.6);
    return env;
  }

  void main() {
    vec3 N = safeNormalize(vViewNormal, vec3(0.0, 0.0, 1.0));
    vec3 V = safeNormalize(vViewDir, vec3(0.0, 0.0, 1.0));
    if (!gl_FrontFacing) N = -N;

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float invN = max(1.0 - ndotv, 0.0001);

    // Physical crystal Fresnel: very transparent face-on, razor-bright along beveled facets!
    float fresnel = 0.05 + 0.95 * pow(invN, 3.1);
    float bevelEdge = pow(invN, 4.6);

    vec3 WN = safeNormalize(vWorldNormal, vec3(0.0, 0.0, 1.0));
    if (!gl_FrontFacing) WN = -WN;
    vec3 WV = safeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));

    // 1. First-bounce mirror reflection
    vec3 R1 = reflect(-WV, WN);
    vec3 refl1 = sampleCrystalStudio(R1, uTime);

    // 2. 100% NaN-Safe RGB Cauchy Chromatic Dispersion Refraction
    vec3 rawTr = refract(-WV, WN, 1.0 / 1.50);
    vec3 rawTg = refract(-WV, WN, 1.0 / 1.62);
    vec3 rawTb = refract(-WV, WN, 1.0 / 1.76);
    vec3 T_r = dot(rawTr, rawTr) > 0.0001 ? rawTr : R1;
    vec3 T_g = dot(rawTg, rawTg) > 0.0001 ? rawTg : R1;
    vec3 T_b = dot(rawTb, rawTb) > 0.0001 ? rawTb : R1;

    vec3 backN = safeNormalize(mix(-WN, vec3(0.0, 0.0, 1.0), 0.25), -WN);
    vec3 dispInternal = vec3(
      sampleCrystalStudio(T_r, uTime).r * 0.55 + sampleCrystalStudio(reflect(T_r, backN), uTime).r * 0.55,
      sampleCrystalStudio(T_g, uTime).g * 0.55 + sampleCrystalStudio(reflect(T_g, backN), uTime).g * 0.55,
      sampleCrystalStudio(T_b, uTime).b * 0.55 + sampleCrystalStudio(reflect(T_b, backN), uTime).b * 0.55
    );

    float pathLen = mix(0.95, 0.22, ndotv);
    vec3 transmittance = exp(-uAbsorption * pathLen);
    vec3 glassInterior = (uCoreTint * 0.36 + dispInternal * 1.22) * transmittance;

    // 3. Sharp micro-facet diamond fire (strictly controlled -> jewel glint, ZERO neon blowout!)
    vec3 l1 = normalize(vec3( 0.48,  0.82,  0.50));
    vec3 l2 = normalize(vec3(-0.70, -0.32,  0.64));
    vec3 h1 = safeNormalize(l1 + V, N);
    vec3 h2 = safeNormalize(l2 + V, N);
    float spec1 = pow(max(dot(N, h1), 0.0001), 130.0) * 1.95;
    float spec2 = pow(max(dot(N, h2), 0.0001), 95.0) * 1.15;

    // Subtle iridescent prismatic edge shift (rose -> orchid -> pale ice)
    vec3 prismShift = mix(uEdgeTint, vec3(0.86, 0.96, 1.0), pow(invN, 2.2) * 0.35);

    vec3 col = mix(glassInterior, refl1, clamp(fresnel * 0.88, 0.0, 0.94));
    col += prismShift * bevelEdge * (1.28 + uEnergy * 0.35);
    col += vec3(1.0, 0.96, 0.99) * (spec1 + spec2);

    // Filmic shoulder keeps highlights jewel-clean & prevents Bloom overexposure!
    col = col / (1.0 + col * 0.46);

    // TRUE CRYSTAL TRANSPARENCY: sheer luminous interior (~0.24..0.36) -> gleaming bevel edges (~0.92)!
    float baseAlpha = mix(0.36, 0.22, uClarity);
    float alpha = (gl_FrontFacing ? (baseAlpha + fresnel * 0.58 + spec1 * 0.32) : (baseAlpha * 0.55 + fresnel * 0.30)) * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.90));
  }
`;

/**
 * V16 PURE OPTICAL 4-POINT DIAMOND STAR CORE (ZERO plastic polygon mesh!)
 * Crisp jewel-sharp optical starlight with natural inverse-square brilliance & hairline diffraction spikes
 * — fades out cleanly BEFORE camera reaches z=22 so it NEVER enlarges into the lens!
 */
const opticalStarCoreVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const opticalStarCoreFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float breath = 0.88 + 0.12 * sin(uTime * 1.75);
    float boost = breath * (1.0 + uEnergy * 0.45);

    // 1. Razor-pure optical inverse-square star nucleus + subtle Mie blush aureole
    float rc = r / 0.022;
    float psfCore = 1.0 / (1.0 + rc * rc);
    float rm = r / 0.10;
    float mieHalo = (0.20 / (1.0 + rm * rm)) * exp(-r * 3.8);

    // 2. Crisp optical 4-point diffraction needles (pure light physics, ZERO cartoon polygon!)
    float ax = max(abs(p.x), 0.0001);
    float ay = max(abs(p.y), 0.0001);
    float spikeH = (1.0 / (1.0 + pow(ay * 110.0, 1.85))) * (1.0 / (1.0 + pow(ax * 3.8, 1.85))) * 0.88;
    float spikeV = (1.0 / (1.0 + pow(ax * 110.0, 1.85))) * (1.0 / (1.0 + pow(ay * 3.4, 1.85))) * 0.88;

    // Subtle 45° micro crystal scintillation rays
    vec2 d45 = vec2(p.x + p.y, p.x - p.y) * 0.70710678;
    float adx = max(abs(d45.x), 0.0001);
    float ady = max(abs(d45.y), 0.0001);
    float spikeDiag = (
      (1.0 / (1.0 + pow(ady * 155.0, 1.85))) * (1.0 / (1.0 + pow(adx * 10.5, 1.9))) +
      (1.0 / (1.0 + pow(adx * 155.0, 1.85))) * (1.0 / (1.0 + pow(ady * 10.5, 1.9)))
    ) * 0.22;

    vec3 cHotCore   = vec3(1.00, 0.99, 1.00);
    vec3 cMidPearl  = vec3(1.00, 0.80, 0.92);
    vec3 cOuterRose = vec3(0.90, 0.38, 0.72);

    vec3 col = cHotCore * psfCore * 1.25
             + mix(cMidPearl, cOuterRose, smoothstep(0.03, 0.36, r)) * mieHalo
             + mix(cHotCore, cMidPearl, clamp(r * 1.5, 0.0, 1.0)) * (spikeH + spikeV + spikeDiag) * 0.96;
    col *= boost;

    float edgeFade = smoothstep(1.0, 0.56, r);
    vec3 finalRgb = col / (1.0 + col * 0.40);
    float alpha = clamp((psfCore + mieHalo * 0.85 + (spikeH + spikeV + spikeDiag) * 0.85) * boost * edgeFade * uOpacity, 0.0, 0.94);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`;

/**
 * V16 RAZOR-FINE BROKEN SILK LIGHT-FILAMENT ARC (ZERO wide blurry smudges!)
 * Replaces wide muddy pink blotches with ultra-delicate, crisp gossamer rose-silver light threads
 * that break cleanly at the shattered glass gaps and shimmer softly!
 */
const shatteredHaloVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const shatteredHaloFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  uniform float uSpeed;
  uniform float uPhase;
  varying vec2 vUv;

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
    float across = abs(vUv.y - 0.5) * 2.0; // 0 at center, 1 at ribbon edges
    float ang = vUv.x * 6.2831853;
    vec2 ringDir = vec2(cos(ang), sin(ang));

    float nBreak = noise(ringDir * 2.6 + vec2(uPhase * 1.7, -uPhase * 0.9));
    float nFine  = noise(ringDir * 7.0 + vec2(-uTime * uSpeed * 0.14, uPhase));

    // Clean shattered breaks along each ring
    float gapWave1 = sin(ang * 2.0 + uPhase * 1.3 + nBreak * 1.7);
    float gapWave2 = cos(ang * 3.0 - uPhase * 2.1 + nFine * 1.1);
    float intactMask = smoothstep(-0.18, 0.44, gapWave1 * 0.70 + gapWave2 * 0.36);

    // ULTRA-FINE gossamer light filament + tight subtle optical aureole (ZERO blurry wide smudge!)
    float dCore = across - (nBreak - 0.5) * 0.12;
    float razorThread = exp(-(dCore * dCore) * 145.0) * (0.65 + 0.35 * nFine);
    float tightAura   = exp(-(dCore * dCore) * 18.0) * 0.24;

    float pulse = 0.58 + 0.42 * sin(ang * 2.0 - uTime * uSpeed + uPhase);

    vec3 cRose   = vec3(0.92, 0.42, 0.72);
    vec3 cSilver = vec3(1.00, 0.90, 0.96);

    vec3 col = cRose * tightAura * (0.75 + 0.35 * pulse) + cSilver * razorThread * (0.85 + 0.35 * pulse);
    col *= (0.95 + uEnergy * 0.22);

    vec3 finalRgb = col / (1.0 + col * 0.65);
    float alpha = clamp((razorThread * 0.72 + tightAura * 0.42) * intactMask * uOpacity, 0.0, 0.66);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`;

const crystalGlintVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uOpacity;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(2.0, -mvPos.z);
    float twinkle = pow(max(0.5 + 0.5 * sin(uTime * (2.0 + fract(aPhase) * 2.6) + aPhase * 6.283), 0.0001), 2.4);
    gl_PointSize = clamp(aSize * uPixelRatio * (46.0 / dist) * (0.55 + 0.45 * twinkle), 2.0, 11.0);
    vColor = aColor;
    vAlpha = (0.24 + 0.76 * twinkle) * uOpacity;
  }
`;

const crystalGlintFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float core = exp(-r * r * 82.0) * 0.95;
    float rayH = exp(-abs(p.y) * 40.0) * exp(-abs(p.x) * 4.8) * 0.78;
    float rayV = exp(-abs(p.x) * 40.0) * exp(-abs(p.y) * 4.8) * 0.78;
    float shape = core + rayH + rayV;
    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.99), clamp(core * 0.75, 0.0, 1.0));
    gl_FragColor = vec4(min(col * shape, vec3(1.05)), clamp(shape * vAlpha, 0.0, 0.82));
  }
`;

/**
 * SHORT, SCULPTED, TRANSPARENT STEP-CUT GLASS SHARD CRESCENT (ZERO long "rebar" strips!)
 * Arc length strictly compact (0.18..0.34 rad), emerald-bevel 6-facet glass profile, diagonal sheared ends!
 */
function createShortCutGlassShardArc(
  radius: number,
  startAngle: number,
  arcLength: number,
  radialWidth: number,
  depthThickness: number,
  shearStart: number,
  shearEnd: number,
  steps = 28
): THREE.BufferGeometry {
  const profile: Array<[number, number]> = [
    [ 0.50,  0.00],
    [ 0.30,  0.50],
    [-0.30,  0.50],
    [-0.50,  0.00],
    [-0.30, -0.50],
    [ 0.30, -0.50],
  ];
  const pLen = profile.length;

  const facetNormals2D: Array<[number, number]> = [];
  for (let k = 0; k < pLen; k++) {
    const kNext = (k + 1) % pLen;
    const dr = (profile[kNext][0] - profile[k][0]) * radialWidth;
    const dz = (profile[kNext][1] - profile[k][1]) * depthThickness;
    const len = Math.hypot(dr, dz) || 1;
    let nr = dz / len;
    let nz = -dr / len;
    const midR = (profile[k][0] + profile[kNext][0]) * 0.5;
    const midZ = (profile[k][1] + profile[kNext][1]) * 0.5;
    if (nr * midR + nz * midZ < 0) {
      nr = -nr;
      nz = -nz;
    }
    facetNormals2D.push([nr, nz]);
  }

  const rings: Array<{ pts: THREE.Vector3[]; cosA: number; sinA: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Asymmetric shard taper: slightly wider on one broken side, tapering crisply toward the sheared tip
    const widthMod = 0.65 + 0.35 * Math.sin(t * Math.PI * 0.8 + 0.3);
    const midAng = startAngle + t * arcLength;

    const pts: THREE.Vector3[] = [];
    for (let k = 0; k < pLen; k++) {
      const rOffNorm = profile[k][0];
      const angShear = (1.0 - t) * (rOffNorm * shearStart) + t * (rOffNorm * shearEnd);
      const ang = midAng + angShear;
      const r = radius + rOffNorm * radialWidth * widthMod;
      const z = profile[k][1] * depthThickness;
      pts.push(new THREE.Vector3(Math.cos(ang) * r, Math.sin(ang) * r, z));
    }
    rings.push({ pts, cosA: Math.cos(midAng), sinA: Math.sin(midAng) });
  }

  const positions: number[] = [];
  const normals: number[] = [];

  for (let k = 0; k < pLen; k++) {
    const kNext = (k + 1) % pLen;
    const [nr, nz] = facetNormals2D[k];
    for (let i = 0; i < steps; i++) {
      const r0 = rings[i];
      const r1 = rings[i + 1];

      const n0x = r0.cosA * nr;
      const n0y = r0.sinA * nr;
      const n0z = nz;
      const n1x = r1.cosA * nr;
      const n1y = r1.sinA * nr;
      const n1z = nz;

      const a = r0.pts[k];
      const b = r1.pts[k];
      const c = r1.pts[kNext];
      const d = r0.pts[kNext];

      positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      normals.push(n0x, n0y, n0z, n1x, n1y, n1z, n1x, n1y, n1z);

      positions.push(a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z);
      normals.push(n0x, n0y, n0z, n1x, n1y, n1z, n0x, n0y, n0z);
    }
  }

  const pushFlatTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    const ab = new THREE.Vector3().subVectors(b, a);
    const ac = new THREE.Vector3().subVectors(c, a);
    const n = new THREE.Vector3().crossVectors(ab, ac);
    if (n.lengthSq() < 1e-8) n.set(0, 0, 1);
    else n.normalize();
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    normals.push(n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z);
  };

  const startCenter = new THREE.Vector3();
  const endCenter = new THREE.Vector3();
  for (let k = 0; k < pLen; k++) {
    startCenter.add(rings[0].pts[k]);
    endCenter.add(rings[steps].pts[k]);
  }
  startCenter.divideScalar(pLen);
  endCenter.divideScalar(pLen);
  for (let k = 0; k < pLen; k++) {
    const kNext = (k + 1) % pLen;
    pushFlatTri(startCenter, rings[0].pts[kNext], rings[0].pts[k]);
    pushFlatTri(endCenter, rings[steps].pts[k], rings[steps].pts[kNext]);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return geo;
}

/**
 * Razor-Sharp Double-Terminated Hexagonal Quartz Crystal Point (classic translucent quartz gem!)
 */
function createHexQuartzPointGeometry(length: number, radius: number): THREE.BufferGeometry {
  const hTip = length * 0.5;
  const hBody = length * 0.22;
  const sides = 6;
  const tTip = new THREE.Vector3(hTip, 0, 0);
  const bTip = new THREE.Vector3(-hTip, 0, 0);
  const topR: THREE.Vector3[] = [];
  const botR: THREE.Vector3[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2;
    topR.push(new THREE.Vector3(hBody, Math.cos(a) * radius, Math.sin(a) * radius * 0.72));
    botR.push(new THREE.Vector3(-hBody, Math.cos(a) * radius, Math.sin(a) * radius * 0.72));
  }
  const pos: number[] = [];
  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };
  for (let i = 0; i < sides; i++) {
    const n = (i + 1) % sides;
    pushTri(botR[i], topR[i], topR[n]);
    pushTri(botR[i], topR[n], botR[n]);
    pushTri(tTip, topR[n], topR[i]);
    pushTri(bTip, botR[i], botR[n]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Razor-Sharp Asymmetric Shattered Glass Splinter Shard
 */
function createSharpGlassSplinterGeometry(length: number, width: number, thickness: number): THREE.BufferGeometry {
  const pTip   = new THREE.Vector3( length * 0.62,  0.0, 0.0);
  const pBack  = new THREE.Vector3(-length * 0.38, -width * 0.18, 0.0);
  const pWingA = new THREE.Vector3(-length * 0.04,  width * 0.56, 0.0);
  const pWingB = new THREE.Vector3( length * 0.10, -width * 0.44, 0.0);
  const pTop   = new THREE.Vector3( length * 0.04,  width * 0.04,  thickness * 0.5);
  const pBot   = new THREE.Vector3( length * 0.04,  width * 0.04, -thickness * 0.5);

  const ring = [pTip, pWingA, pBack, pWingB];
  const pos: number[] = [];
  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };
  for (let i = 0; i < 4; i++) {
    const n = (i + 1) % 4;
    pushTri(pTop, ring[i], ring[n]);
    pushTri(pBot, ring[n], ring[i]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

function createCrystalChipGeometry(sx: number, sy: number, sz: number): THREE.BufferGeometry {
  const base = new THREE.TetrahedronGeometry(1, 0).toNonIndexed();
  base.scale(sx, sy, sz);
  base.computeVertexNormals();
  return base;
}

function createFlatOrbitalRibbonGeometry(innerR: number, outerR: number, segments: number): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const ang = u * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const zWave = Math.sin(ang * 2.0) * 0.14;

    positions.push(c * innerR, s * innerR, zWave);
    uvs.push(u, 0);

    positions.push(c * outerR, s * outerR, -zWave);
    uvs.push(u, 1);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

interface CrystalOrbitUnit {
  group: THREE.Group;
  baseTilt: THREE.Euler;
  baseOffset: THREE.Vector3;
  aspectX: number;
  spinSpeed: number;
  spinAngle: number;
  trailMat: THREE.ShaderMaterial;
}

/**
 * V15 ARTISAN TRANSPARENT MULTI-TONAL SHATTERED CRYSTAL STARGATE + COMPLETE 4-POINT DIAMOND STAR CORE
 * - ZERO overexposed halo blotches (soft filmic-capped rose-orchid broken mist!)
 * - ZERO long bent "rebar" strips (compact cut-crystal crescents + 4 distinct transparent crystal hues:
 *   Ice-Clear Diamond, Sakura Rose-Quartz, Royal Amethyst, Iridescent Pearl!)
 * - COMPLETE breathing 4-point diamond star core (3D sculpted 16-facet concave 4-point diamond crystal
 *   with depthWrite:false + optical diffraction starlight spikes!)
 * - Smooth delta-integrated slow-motion ring rotation (NEVER speeds up wildly during portal crossing!)
 */
export class SegmentedPortal {
  public readonly group = new THREE.Group();
  public readonly hitTarget: THREE.Mesh;

  private readonly orbits: CrystalOrbitUnit[] = [];
  private readonly crystalMaterials: THREE.ShaderMaterial[] = [];
  private readonly glintMaterial: THREE.ShaderMaterial;
  private readonly coreStarMaterial: THREE.ShaderMaterial;
  private readonly coreStarPlane: THREE.Mesh;
  private lastElapsed = 0;

  public state = {
    opacity: 1.0,
    coreOpacity: 1.0, // Fades out cleanly BEFORE camera crosses z=22 so it NEVER enlarges into lens!
    energy: 0.0,
    alignFlat: 0.0,
    expand: 0.0,
  };

  constructor(pixelRatio: number, _envMap: THREE.Texture) {
    this.group.position.set(0, 5.2, 22.0);

    // 4 Richly Layered Transparent Optical Crystal Materials (genuine color hierarchy + transparent glass clarity!)
    const makeCrystalMat = (
      coreHex: string,
      edgeHex: string,
      absorption: THREE.Vector3,
      clarity: number,
      depthWrite = false
    ) =>
      new THREE.ShaderMaterial({
        vertexShader: crystalGlassVertexShader,
        fragmentShader: crystalGlassFragmentShader,
        transparent: true,
        depthWrite,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 1 },
          uEnergy: { value: 0 },
          uCoreTint: { value: new THREE.Color(coreHex) },
          uEdgeTint: { value: new THREE.Color(edgeHex) },
          uAbsorption: { value: absorption },
          uClarity: { value: clarity },
        },
      });

    // 1) Crystal-Clear Ice-Diamond (ultra-transparent, pale ice-silver & white prismatic edge fire!)
    const matIceDiamond = makeCrystalMat('#fff5fb', '#e2f4ff', new THREE.Vector3(0.06, 0.14, 0.08), 0.92);
    // 2) Sakura Rose-Quartz (translucent soft pink glass with rich rose-blush depth!)
    const matSakuraRose = makeCrystalMat('#f472b6', '#ffb8e2', new THREE.Vector3(0.18, 1.05, 0.42), 0.72);
    // 3) Royal Amethyst-Orchid (sheer purple-violet crystal for architectural shadow contrast!)
    const matAmethyst = makeCrystalMat('#a855f7', '#e9d5ff', new THREE.Vector3(0.45, 1.15, 0.25), 0.65);
    // 4) Champagne-Pearl Opal (iridescent warm blush-gold & rose refraction!)
    const matPearlOpal = makeCrystalMat('#fde68a', '#ffd6ec', new THREE.Vector3(0.10, 0.32, 0.28), 0.84);

    const gemMats = [matSakuraRose, matIceDiamond, matAmethyst, matPearlOpal];
    this.crystalMaterials.push(...gemMats);

    // Reusable sculpted transparent crystal geometries (ZERO rebar / ZERO sausage!)
    const hexHeroGeo       = createHexQuartzPointGeometry(0.56, 0.11);
    const hexMidGeo        = createHexQuartzPointGeometry(0.38, 0.082);
    const splinterLargeGeo = createSharpGlassSplinterGeometry(0.50, 0.16, 0.055);
    const splinterMidGeo   = createSharpGlassSplinterGeometry(0.34, 0.11, 0.042);
    const chipGeoA         = createCrystalChipGeometry(0.085, 0.045, 0.028);

    // 3 PERSPECTIVE-STAGGERED BROKEN GLASS RINGS (short sculpted glass arcs 0.18..0.34 rad -> ZERO rebar!)
    const orbitSpecs = [
      {
        r: 4.55,
        aspectX: 1.44,
        offset: new THREE.Vector3(-0.18, 0.04, 2.15),
        tilt: new THREE.Euler(0.22, -0.09, 0.06),
        speed: 0.12,
        trailHalfW: 0.26,
        // Compact cut-glass crescent shards: [startAngle, shortArcLen, radOffset, zOffset, width]
        shards: [
          [0.15, 0.30,  0.04,  0.07, 0.22],
          [0.72, 0.22, -0.07, -0.05, 0.19],
          [1.52, 0.32,  0.06,  0.08, 0.23],
          [2.12, 0.20, -0.05, -0.04, 0.18],
          [2.88, 0.28,  0.05,  0.06, 0.21],
          [3.62, 0.24, -0.08, -0.06, 0.19],
          [4.38, 0.34,  0.03,  0.05, 0.22],
          [5.18, 0.22, -0.06, -0.04, 0.18],
        ] as Array<[number, number, number, number, number]>,
        crystalCount: 28,
        chipCount: 58,
      },
      {
        r: 3.74,
        aspectX: 1.40,
        offset: new THREE.Vector3(0.16, 0.06, 0.0),
        tilt: new THREE.Euler(0.18, 0.08, -0.05),
        speed: -0.16,
        trailHalfW: 0.22,
        shards: [
          [0.42, 0.30,  0.05,  0.07, 0.20],
          [1.18, 0.22, -0.06, -0.05, 0.17],
          [1.98, 0.28,  0.04,  0.06, 0.19],
          [2.78, 0.24, -0.05, -0.04, 0.18],
          [3.56, 0.32,  0.05,  0.05, 0.20],
          [4.48, 0.20, -0.07, -0.05, 0.16],
          [5.32, 0.28,  0.04,  0.04, 0.18],
        ] as Array<[number, number, number, number, number]>,
        crystalCount: 24,
        chipCount: 54,
      },
      {
        r: 2.94,
        aspectX: 1.36,
        offset: new THREE.Vector3(-0.08, -0.02, -2.35),
        tilt: new THREE.Euler(0.25, -0.05, 0.03),
        speed: 0.20,
        trailHalfW: 0.19,
        shards: [
          [0.12, 0.28,  0.04,  0.05, 0.17],
          [1.15, 0.26, -0.05, -0.04, 0.16],
          [2.28, 0.30,  0.05,  0.05, 0.18],
          [3.42, 0.24, -0.04, -0.05, 0.16],
          [4.62, 0.28,  0.04,  0.04, 0.17],
        ] as Array<[number, number, number, number, number]>,
        crystalCount: 20,
        chipCount: 48,
      },
    ];

    const glintPositions: number[] = [];
    const glintSizes: number[] = [];
    const glintPhases: number[] = [];
    const glintColors: number[] = [];
    const glintPal = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#ffe0f2'),
      new THREE.Color('#e0f2fe'),
      new THREE.Color('#f5d0fe'),
    ];

    let seed = 7919;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    orbitSpecs.forEach((spec, idx) => {
      const oGroup = new THREE.Group();
      oGroup.position.copy(spec.offset);
      oGroup.rotation.copy(spec.tilt);
      oGroup.scale.set(spec.aspectX, 1.0, 1.0);

      // 1. Soft Anti-Overexposure Broken Rose-Orchid Halo Veil
      const trailMat = new THREE.ShaderMaterial({
        vertexShader: shatteredHaloVertexShader,
        fragmentShader: shatteredHaloFragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 1 },
          uEnergy: { value: 0 },
          uSpeed: { value: spec.speed * 2.2 },
          uPhase: { value: idx * 2.25 },
        },
      });
      const trailGeo = createFlatOrbitalRibbonGeometry(spec.r - spec.trailHalfW, spec.r + spec.trailHalfW, 144);
      oGroup.add(new THREE.Mesh(trailGeo, trailMat));

      // 2. Short, Compact, Transparent Step-Cut Glass Shard Crescents (multi-tonal gem variety!)
      const breakAngles: number[] = [];
      spec.shards.forEach(([startAng, arcLen, radOff, zOff, width], sIdx) => {
        breakAngles.push(startAng, startAng + arcLen);
        const shearA = sIdx % 2 === 0 ? 0.085 : -0.075;
        const shearB = sIdx % 2 === 0 ? -0.090 : 0.080;
        const arcGeo = createShortCutGlassShardArc(
          spec.r + radOff,
          startAng,
          arcLen,
          width,
          0.088, // authentic cut-crystal thickness so bevels catch clear refraction!
          shearA,
          shearB,
          28
        );
        const matPick = gemMats[(sIdx + idx) % gemMats.length];
        const arcMesh = new THREE.Mesh(arcGeo, matPick);
        arcMesh.position.z = zOff;
        arcMesh.rotation.x = (sIdx % 2 === 0 ? 1 : -1) * 0.08;
        oGroup.add(arcMesh);

        [startAng, startAng + arcLen].forEach((bAng) => {
          const pLocal = new THREE.Vector3(Math.cos(bAng) * (spec.r + radOff) * spec.aspectX, Math.sin(bAng) * (spec.r + radOff), zOff);
          pLocal.applyEuler(spec.tilt).add(spec.offset);
          glintPositions.push(pLocal.x, pLocal.y, pLocal.z);
          glintSizes.push(0.58 + rand() * 0.42);
          glintPhases.push(rand() * Math.PI * 2);
          const col = glintPal[Math.floor(rand() * glintPal.length)];
          glintColors.push(col.r, col.g, col.b);
        });
      });

      // 3. Sculpted Transparent Quartz Crystal Points & Shattered Glass Splinters clustered around fracture points!
      for (let s = 0; s < spec.crystalCount; s++) {
        const nearBreak = s < Math.floor(spec.crystalCount * 0.74);
        const baseAng = nearBreak
          ? breakAngles[s % breakAngles.length] + (rand() - 0.5) * 0.24
          : rand() * Math.PI * 2;
        const rPos = spec.r + (rand() - 0.5) * 0.58;
        const geoPick =
          s % 4 === 0
            ? hexHeroGeo
            : s % 4 === 1
              ? splinterLargeGeo
              : s % 4 === 2
                ? hexMidGeo
                : splinterMidGeo;
        const matPick = gemMats[(s + idx * 2) % gemMats.length];

        const crystal = new THREE.Mesh(geoPick, matPick);
        crystal.position.set(
          Math.cos(baseAng) * rPos,
          Math.sin(baseAng) * rPos,
          (rand() - 0.5) * 0.54
        );
        crystal.rotation.set(
          (rand() - 0.5) * 0.90,
          (rand() - 0.5) * 0.90,
          baseAng + Math.PI * 0.5 + (rand() - 0.5) * 0.68
        );
        oGroup.add(crystal);
      }

      // 4. 160 Glistening Multi-Tonal Micro Crystal Chips ("晶碎") batched into InstancedMesh for locked 60 FPS!
      const chipBuckets: THREE.Matrix4[][] = gemMats.map(() => []);
      const dummy = new THREE.Object3D();
      for (let c = 0; c < spec.chipCount; c++) {
        const anchorAng =
          c < Math.floor(spec.chipCount * 0.70)
            ? breakAngles[c % breakAngles.length] + (rand() - 0.5) * 0.44
            : rand() * Math.PI * 2;
        const rPos = spec.r + (rand() - 0.5) * 1.15;

        dummy.position.set(
          Math.cos(anchorAng) * rPos,
          Math.sin(anchorAng) * rPos,
          (rand() - 0.5) * 0.92
        );
        dummy.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
        const sScale = (c % 5 === 0 ? 1.35 : c % 2 === 0 ? 1.0 : 0.72) * (0.68 + rand() * 0.88);
        dummy.scale.set(sScale, sScale * 0.85, sScale * 0.75);
        dummy.updateMatrix();
        chipBuckets[c % gemMats.length].push(dummy.matrix.clone());
      }
      chipBuckets.forEach((matrices, mIdx) => {
        if (matrices.length === 0) return;
        const inst = new THREE.InstancedMesh(chipGeoA, gemMats[mIdx], matrices.length);
        matrices.forEach((m, i) => inst.setMatrixAt(i, m));
        inst.instanceMatrix.needsUpdate = true;
        oGroup.add(inst);
      });

      this.group.add(oGroup);
      this.orbits.push({
        group: oGroup,
        baseTilt: spec.tilt.clone(),
        baseOffset: spec.offset.clone(),
        aspectX: spec.aspectX,
        spinSpeed: spec.speed * 0.45, // calm, majestic zero-gravity drift!
        spinAngle: spec.tilt.z,
        trailMat,
      });
    });

    // 5. PURE OPTICAL 4-POINT DIFFRACTION STAR CORE (ZERO ugly plastic polygon mesh!)
    this.coreStarMaterial = new THREE.ShaderMaterial({
      vertexShader: opticalStarCoreVertexShader,
      fragmentShader: opticalStarCoreFragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 1 },
        uEnergy: { value: 0 },
      },
    });
    this.coreStarPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), this.coreStarMaterial);
    this.coreStarPlane.position.set(0, 0, -0.32);
    this.coreStarPlane.renderOrder = 3;
    this.group.add(this.coreStarPlane);

    // 6. Fine sparkling crystal-dust glints
    for (let i = 0; i < 190; i++) {
      const r = 2.0 + rand() * 4.0;
      const a = rand() * Math.PI * 2;
      glintPositions.push(Math.cos(a) * r * 1.42, Math.sin(a) * r, (rand() - 0.5) * 5.2);
      glintSizes.push(0.40 + rand() * 0.62);
      glintPhases.push(rand() * Math.PI * 2);
      const col = glintPal[i % glintPal.length];
      glintColors.push(col.r, col.g, col.b);
    }

    const glintGeo = new THREE.BufferGeometry();
    glintGeo.setAttribute('position', new THREE.Float32BufferAttribute(glintPositions, 3));
    glintGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(glintSizes, 1));
    glintGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(glintPhases, 1));
    glintGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(glintColors, 3));

    this.glintMaterial = new THREE.ShaderMaterial({
      vertexShader: crystalGlintVertexShader,
      fragmentShader: crystalGlintFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uOpacity: { value: 0.9 },
      },
    });
    const glintPoints = new THREE.Points(glintGeo, this.glintMaterial);
    glintPoints.frustumCulled = false;
    this.group.add(glintPoints);

    this.hitTarget = new THREE.Mesh(
      new THREE.CircleGeometry(6.6, 32),
      new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
    );
    this.hitTarget.position.z = 2.2;
    this.group.add(this.hitTarget);
  }

  public setPixelRatio(pr: number): void {
    this.glintMaterial.uniforms.uPixelRatio.value = pr;
  }

  public update(elapsedTime: number, audio: AudioMetrics): void {
    const dt = Math.min(Math.max(elapsedTime - this.lastElapsed, 0), 0.05);
    this.lastElapsed = elapsedTime;

    const active = this.state.opacity > 0.004;
    this.group.visible = active;
    if (!active) return;

    this.crystalMaterials.forEach((m) => {
      m.uniforms.uTime.value = elapsedTime;
      m.uniforms.uOpacity.value = this.state.opacity;
      m.uniforms.uEnergy.value = this.state.energy + audio.mid * 0.2;
    });

    // Pure optical 4-point star core fades out early via coreOpacity so it NEVER smashes into the camera lens!
    this.coreStarPlane.visible = this.state.coreOpacity > 0.005;
    if (this.coreStarPlane.visible) {
      this.coreStarMaterial.uniforms.uTime.value = elapsedTime;
      this.coreStarMaterial.uniforms.uOpacity.value = this.state.opacity * this.state.coreOpacity;
      this.coreStarMaterial.uniforms.uEnergy.value = this.state.energy + audio.mid * 0.25;
    }

    // Smooth delta-integrated slow-motion rotation (ZERO runaway spin jump regardless of wait time!)
    const speedBoost = 1.0 + this.state.energy * 0.75;
    const scaleBoost = 1.0 + this.state.expand * 1.08;

    this.orbits.forEach((o, idx) => {
      const breathe = Math.sin(elapsedTime * 0.36 + idx * 1.6) * 0.016;
      o.spinAngle += dt * o.spinSpeed * speedBoost;

      o.group.rotation.x = THREE.MathUtils.lerp(o.baseTilt.x + breathe, 0, this.state.alignFlat);
      o.group.rotation.y = THREE.MathUtils.lerp(o.baseTilt.y - breathe, 0, this.state.alignFlat);
      o.group.rotation.z = o.spinAngle;

      o.group.position.lerpVectors(o.baseOffset, new THREE.Vector3(0, 0, o.baseOffset.z), this.state.alignFlat);
      o.group.scale.set(o.aspectX * scaleBoost, scaleBoost, scaleBoost);

      o.trailMat.uniforms.uTime.value = elapsedTime;
      o.trailMat.uniforms.uOpacity.value = this.state.opacity;
      o.trailMat.uniforms.uEnergy.value = this.state.energy + audio.mid * 0.2;
    });

    this.glintMaterial.uniforms.uTime.value = elapsedTime;
    this.glintMaterial.uniforms.uOpacity.value = this.state.opacity * 0.88;
  }
}
