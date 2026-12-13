import * as THREE from 'three';

/**
 * Builds a TRUE 3D HELICAL SILK AURORA RIBBON MESH spiraling along the Z-tunnel!
 * - Real 3D perspective foreshortening & parallax as the camera pushes forward and pulls back!
 * - ZERO 2D polar atan() seams, ZERO blurry 2D pinwheel smudges!
 * - Two ribbons placed 180° apart (phase = 0 & PI) sweep out grandly into lower-left & upper-right
 *   just like the reference video's rotating twin aurora curtains!
 */
function create3DHelicalAuroraRibbonGeometry(
  phaseOffset: number,
  widthBias = 1.0,
  uSteps = 76,
  vSteps = 14
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= uSteps; i++) {
    const u = i / uSteps; // 0 = deep far vanishing end -> 1 = wide foreground wrapping past camera!
    const z = THREE.MathUtils.lerp(-5.0, 25.5, u);

    // Graceful 3D funnel flare
    const tunnelR = 1.40 + Math.pow(u, 1.44) * 11.4;

    // Multi-inflection organic S-curve waves ("有凸有凹" — multiple convex crests & concave troughs along length!)
    const uEase = Math.pow(u, 0.72);
    const radialWave =
      (Math.sin(u * Math.PI * 3.1 + phaseOffset) * 0.95 +
        Math.cos(u * Math.PI * 5.2 - phaseOffset * 0.65) * 0.44) *
      uEase;
    const angWave =
      (Math.sin(u * Math.PI * 2.7 - phaseOffset * 0.5) * 0.25 +
        Math.cos(u * Math.PI * 4.8 + phaseOffset * 0.8) * 0.11) *
      uEase;

    // Sweeping logarithmic spiral twist with organic multi-inflection bend
    const theta = phaseOffset + u * 3.05 + angWave;

    // Balanced lush ribbon tail width (neither upper too wide nor lower too narrow!)
    const angSpan = THREE.MathUtils.lerp(0.84, 1.92 * widthBias, Math.pow(u, 0.80));

    for (let j = 0; j <= vSteps; j++) {
      const v = j / vSteps;
      const vCentered = (v - 0.5) * 2.0;

      const a = theta + vCentered * angSpan * 0.5;
      const edgeRuffle = Math.sin(u * Math.PI * 4.0 + v * Math.PI * 2.0 + phaseOffset) * (0.24 + u * 0.78);
      const billowR =
        tunnelR +
        radialWave +
        Math.sin(v * Math.PI) * (0.44 + u * 1.35) +
        edgeRuffle;
      const zDrape = z + vCentered * (0.38 + u * 1.42) + Math.cos(u * Math.PI * 3.4 + v * 2.2) * 0.36 * u;

      const x = Math.cos(a) * billowR * 1.20;
      const y = Math.sin(a) * billowR * 0.94;

      positions.push(x, y, zDrape);
      uvs.push(u, v);
    }
  }

  const row = vSteps + 1;
  for (let i = 0; i < uSteps; i++) {
    for (let j = 0; j < vSteps; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + (j + 1);
      const d = i * row + (j + 1);
      indices.push(a, b, c, a, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * REAL 3D SILK AURORA RIBBON SHADER (Rendered on the two 3D helical ribbon meshes!)
 * Paints crisp, flowing layered translucent silk contour strata + satin light folds directly on the
 * 3D curved surface -> genuine 3D foreshortening, crisp terraced silk layers, ZERO light pollution!
 */
const helicalRibbonVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;
    vec3 p = position;
    // Subtle living silk undulation along the 3D ribbon surface
    float wave = sin(uv.x * 8.0 - uTime * 1.6 + uv.y * 4.0) * 0.18 * uv.x;
    p.x += wave;
    p.y += cos(uv.x * 7.0 - uTime * 1.3 + uv.y * 3.0) * 0.14 * uv.x;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const helicalRibbonFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uAuroraShift;
  uniform float uPhase;

  varying vec2 vUv;
  varying float vDepth;

  void main() {
    if (uIntensity <= 0.002) discard;

    // Soft feathered edges along both ribbon width (v) and far/near tunnel ends (u)
    float edgeV = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float edgeU = smoothstep(0.02, 0.22, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float nearFade = smoothstep(0.8, 3.8, vDepth);

    // Ultra-fast silky analytic organic flow (ZERO expensive per-pixel hash noise -> locked 60 FPS!)
    float flow1 = 0.5 + 0.5 * sin(vUv.x * 9.5 - uTime * 1.35 + vUv.y * 5.2 + uPhase);
    float flow2 = 0.5 + 0.5 * cos(vUv.x * 16.0 - uTime * 2.10 - vUv.y * 9.0 - uPhase);

    // 6 CRISP, LAYERED TRANSLUCENT SILK CONTOUR STRATA curving naturally in 3D perspective!
    float strataCoord = vUv.y * 6.0 + (flow1 - 0.5) * 0.72 + sin(vUv.x * 4.5 - uTime * 0.85) * 0.34;
    float wave = sin(strataCoord * 3.14159265);
    float terraceBody = 0.38 + 0.62 * smoothstep(-0.55, 0.65, wave);
    float fCrest = 0.5 + 0.5 * sin(strataCoord * 6.2831853);
    float f2 = fCrest * fCrest;
    float crispFoldLine = (f2 * f2 * f2) * 0.75;

    // Brighter leading silk edges (pure multiplication -> zero pow overhead!)
    float de1 = (vUv.y - 0.20) * 12.0;
    float de2 = (vUv.y - 0.80) * 14.0;
    float leadEdge1 = exp(-(de1 * de1)) * 0.68;
    float leadEdge2 = exp(-(de2 * de2)) * 0.48;
    float satinFlow = 0.68 + 0.32 * sin(vUv.x * 7.0 - uTime * 1.35 + flow2 * 2.0);

    // Palette 0: Deep Wine-Plum & Luminous Rose-Orchid Silk
    vec3 roseDeep  = vec3(0.50, 0.08, 0.34);
    vec3 roseMid   = vec3(0.88, 0.26, 0.62);
    vec3 rosePearl = vec3(1.00, 0.82, 0.95);

    // Palette 1: Signature Aurora Emerald-Cyan & Orchid-Lavender
    vec3 aurDeep   = vec3(0.08, 0.40, 0.52);
    vec3 aurMid    = vec3(0.24, 0.84, 0.84);
    vec3 aurPearl  = vec3(0.86, 0.76, 1.00);

    vec3 cDeep  = mix(roseDeep,  aurDeep,  uAuroraShift);
    vec3 cMid   = mix(roseMid,   aurMid,   uAuroraShift);
    vec3 cPearl = mix(rosePearl, aurPearl, uAuroraShift);

    vec3 col = mix(cDeep, cMid, clamp(terraceBody * 0.82 + flow2 * 0.24, 0.0, 1.0));
    col += cPearl * (crispFoldLine * 0.72 + leadEdge1 * 0.80 + leadEdge2 * 0.58) * satinFlow;

    vec3 finalRgb = col / (1.0 + col * 0.44);

    float alpha = edgeV * edgeU * nearFade * (0.42 + terraceBody * 0.42 + crispFoldLine * 0.34 + leadEdge1 * 0.38) * uIntensity;
    gl_FragColor = vec4(finalRgb, clamp(alpha, 0.0, 0.84));
  }
`;

/**
 * REAL 3D RAZOR-THIN ORGANIC EXPANDING ENERGY RING (2-3px delicate silk thread, NOT a thick light-pollution circle!)
 */
function createThinEnergyRingGeometry(segments = 160): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const ang = u * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    // Finer, more delicate energy thread bounds (0.90..1.10 -> slim crisp energy filament!)
    positions.push(c * 0.90, s * 0.90, 0);
    uvs.push(u, 0);
    positions.push(c * 1.10, s * 1.10, 0);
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

const energyRingVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 p = position;
    float ang = uv.x * 6.2831853;

    // Pronounced asymmetric convex/concave organic ripple ("有凹凸的圆环", NOT a uniform circle!)
    float ripple = 0.115 * sin(ang * 2.0 + 0.75 + uTime * 1.45 + uProgress * 2.1)
                 + 0.088 * cos(ang * 3.0 - 1.15 - uTime * 1.15)
                 + 0.056 * sin(ang * 5.0 + 2.10 + uTime * 1.85)
                 + 0.032 * cos(ang * 7.0 - 0.55 - uTime * 1.40);
    float radScale = 1.0 + ripple;
    p.xy *= radScale;
    p.z += (sin(ang * 3.0 - uTime * 1.5) * 0.12 + cos(ang * 4.0 + uTime * 1.2) * 0.06);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const energyRingFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.002) discard;

    // Razor-delicate slim energy thread + varied asymmetric luminance around perimeter (bright crests & misty troughs!)
    float d = abs(vUv.y - 0.5) * 2.0; // 0 at exact center line, 1 at ribbon edges
    float ang = vUv.x * 6.2831853;

    // Uneven brightness variation around different sections of the ring (like real aurora energy!)
    float brightWave1 = 0.5 + 0.5 * sin(ang * 2.0 - uTime * 1.25 + 0.8);
    float brightWave2 = 0.5 + 0.5 * cos(ang * 3.0 + uTime * 0.90 - 1.3);
    float brightSpot  = pow(max(0.5 + 0.5 * sin(ang + uTime * 0.7 - 0.4), 0.0001), 2.5);
    float lumVar = 0.24 + 0.76 * (brightWave1 * 0.58 + brightWave2 * 0.30 + brightSpot * 0.42);

    float thinWire = exp(-(d * d) * 34.0) * 1.22;
    float softEdge = exp(-(d * d) * 7.2) * 0.34;

    vec3 cRose  = vec3(0.98, 0.58, 0.84);
    vec3 cPearl = vec3(1.00, 0.95, 0.99);
    vec3 cAur   = vec3(0.62, 0.96, 0.95);

    vec3 tint = mix(cRose, cAur, uAuroraShift);
    vec3 col = (tint * softEdge + mix(tint, cPearl, clamp(0.45 + lumVar * 0.45, 0.0, 0.92)) * thinWire) * lumVar;
    col = col / (1.0 + col * 0.38);

    float alpha = clamp((thinWire * 0.90 + softEdge * 0.44) * (0.36 + 0.64 * lumVar) * uOpacity, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Quiet, small optically pure pearlescent core star deep in the vortex center
const vortexCoreVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const vortexCoreFragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Serene small pearlescent star (exact soft glowing point in the center of screenshot #3!)
    float rc = r / 0.11;
    float core = 0.92 / (1.0 + rc * rc);
    float halo = exp(-r * 4.2) * 0.30;
    float edgeFade = smoothstep(1.0, 0.55, r);

    vec3 cCore = vec3(1.00, 0.97, 0.99);
    vec3 cTint = mix(vec3(0.98, 0.62, 0.86), vec3(0.60, 0.96, 0.94), uAuroraShift);
    vec3 col = mix(cTint, cCore, clamp(core * 0.9, 0.0, 1.0)) * (core + halo);
    col = col / (1.0 + col * 0.38);

    gl_FragColor = vec4(col, clamp((core + halo) * edgeFade * uOpacity, 0.0, 0.92));
  }
`;

// Real 3D Hairline Speed-Streak Filaments flying smoothly past camera through the 3D vortex!
const streaksVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  attribute float aZOffset;
  attribute float aSpeed;
  attribute float aEnd;       // 0 = head, 1 = tail
  varying float vEnd;
  varying float vFade;

  void main() {
    vec3 p = position;
    // Continuous smooth forward flow along the 3D Z tunnel!
    float cycle = fract(aZOffset + uProgress * aSpeed * 1.4 + uTime * aSpeed * 0.18);
    float zBase = mix(-4.0, 25.0, cycle);
    float streakLen = 1.6 + aSpeed * 1.8;
    p.z = zBase - aEnd * streakLen;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vEnd = aEnd;
    vFade = smoothstep(0.0, 0.18, cycle) * smoothstep(1.0, 0.80, cycle);
  }
`;

const streaksFragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying float vEnd;
  varying float vFade;

  void main() {
    float taper = 1.0 - vEnd;
    vec3 col = mix(vec3(1.0, 0.88, 0.96), vec3(0.82, 0.98, 1.0), uAuroraShift);
    gl_FragColor = vec4(col, taper * taper * vFade * uOpacity * 0.88);
  }
`;

// 480 Crisp Multi-Depth Radial 4-Point Diamond Stars, Pinpoint Stardust & Soft-Focus Bokeh Orbs
const bokehStarsVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uProgress;
  uniform float uOpacity;
  uniform float uAuroraShift;

  attribute vec3 aBurstPos;
  attribute vec3 aTreeGatherPos;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTier;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vTier;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float expand = 1.0 - pow(max(1.0 - min(1.0, uProgress * 2.2), 0.0001), 2.1);
    float gather = smoothstep(0.48, 0.98, uProgress);

    vec3 center = vec3(0.0, 4.9, 2.0);
    vec3 outPos = center + aBurstPos * (0.28 + 0.72 * expand);
    vec3 pos = mix(outPos, aTreeGatherPos, gather);

    vec3 rel = pos - center;
    float spinAmt = (uProgress * 1.1 + uTime * 0.12) * (aTier > 1.5 ? 1.0 : 0.62);
    rel.xz = rot2(spinAmt) * rel.xz;
    pos = center + rel;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(2.2, -mvPos.z);
    float twinkle = 0.56 + 0.44 * sin(uTime * (2.4 + fract(aPhase) * 3.2) + aPhase * 6.283);

    float sizeScale = aTier < 0.5 ? 160.0 : (aTier < 1.5 ? 140.0 : 84.0);
    float maxPx = aTier < 0.5 ? 26.0 : (aTier < 1.5 ? 20.0 : 9.0);
    float minPx = aTier < 0.5 ? 7.0 : (aTier < 1.5 ? 5.0 : 2.5);
    gl_PointSize = clamp(aSize * uPixelRatio * (sizeScale / dist) * (0.60 + 0.40 * expand), minPx, maxPx);

    vec3 cRoseStar = mix(vec3(1.0, 0.94, 0.98), vec3(0.98, 0.64, 0.86), fract(aPhase * 3.7));
    vec3 cAuroraStar = mix(vec3(0.58, 0.96, 0.92), vec3(0.84, 0.68, 1.0), fract(aPhase * 5.3));
    if (fract(aPhase * 9.1) > 0.78) {
      cAuroraStar = vec3(1.0, 0.94, 0.78);
    }

    vColor = mix(cRoseStar, cAuroraStar, uAuroraShift);
    float tierAlpha = aTier < 0.5 ? 0.96 : (aTier < 1.5 ? 0.42 : 0.86);
    float ndcR = length(gl_Position.xy / max(gl_Position.w, 0.001));
    float centerSafe = mix(0.38, 1.0, smoothstep(0.02, 0.16, ndcR));
    vAlpha = twinkle * uOpacity * tierAlpha * centerSafe * smoothstep(0.0, 0.12, uProgress) * (1.0 - smoothstep(0.78, 1.0, uProgress));
    vTier = aTier;
  }
`;

const bokehStarsFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTier;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float shape = 0.0;
    float coreMix = 0.0;

    if (vTier < 0.5) {
      float core = exp(-r * r * 68.0) * 1.02;
      float bokehHalo = smoothstep(0.46, 0.12, r) * 0.18;
      float rayH = exp(-abs(p.y) * 34.0) * exp(-abs(p.x) * 3.8) * 0.94;
      float rayV = exp(-abs(p.x) * 34.0) * exp(-abs(p.y) * 3.8) * 0.94;
      shape = core + bokehHalo + rayH + rayV;
      coreMix = clamp(core * 0.78 + (rayH + rayV) * 0.35, 0.0, 1.0);
    } else if (vTier < 1.5) {
      float disc = smoothstep(0.50, 0.22, r) * 0.62 + exp(-r * r * 14.0) * 0.26;
      float drRim = (r - 0.34) * 16.0;
      float subtleRim = exp(-(drRim * drRim)) * 0.26;
      shape = disc + subtleRim;
      coreMix = 0.24;
    } else {
      float core = exp(-r * r * 84.0) * 1.0;
      float rayH = exp(-abs(p.y) * 40.0) * exp(-abs(p.x) * 4.8) * 0.68;
      float rayV = exp(-abs(p.x) * 40.0) * exp(-abs(p.y) * 4.8) * 0.68;
      shape = core + rayH + rayV;
      coreMix = clamp(core * 0.80, 0.0, 1.0);
    }

    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.99), coreMix);
    gl_FragColor = vec4(min(col * shape, vec3(1.15)), clamp(shape * vAlpha, 0.0, 0.86));
  }
`;

/**
 * V16 REAL 3D TWIN ROTATING HELICAL AURORA RIBBONS + 3D THIN ENERGY RING + 3D WARP STREAKS & BOKEH
 * Truly 3D geometry in world space around (0, 4.9, z) — gives authentic 3D perspective foreshortening,
 * smooth twin-ribbon rotation opening around the viewer, crisp terraced silk contours, and genuine
 * push-in / pull-back camera parallax!
 */
export class RadialWarpCurtain {
  public readonly group = new THREE.Group();

  private readonly vortexGroup = new THREE.Group();
  private readonly ribbonMaterials: THREE.ShaderMaterial[] = [];
  private readonly energyRingMesh: THREE.Mesh;
  private readonly energyRingMat: THREE.ShaderMaterial;
  private readonly corePearlMesh: THREE.Mesh;
  private readonly corePearlMat: THREE.ShaderMaterial;
  private readonly streaksLines: THREE.LineSegments;
  private readonly streaksMat: THREE.ShaderMaterial;
  private readonly bokehPoints: THREE.Points;
  private readonly bokehMaterial: THREE.ShaderMaterial;

  public state = {
    curtainIntensity: 0.0,
    bokehProgress: 0.0,
    bokehOpacity: 0.0,
    auroraShift: 0.0,
  };

  constructor(pixelRatio: number) {
    // Anchor the 3D vortex centered along the tree & portal sightline (0, 4.9, 0)
    this.vortexGroup.position.set(0, 4.9, 0);
    this.group.add(this.vortexGroup);

    // 1. TWO BALANCED REAL 3D HELICAL SILK AURORA RIBBON MESHES (subtle width compensation keeps upper & lower harmonious!)
    const ribbonConfigs: Array<{ phase: number; widthBias: number }> = [
      { phase: 0.0, widthBias: 0.88 },     // Upper ribbon slightly sleeker so closer tilt never makes it overly wide
      { phase: Math.PI, widthBias: 1.18 }, // Lower ribbon slightly fuller so both sweeping wings look balanced!
    ];
    ribbonConfigs.forEach(({ phase, widthBias }, idx) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: helicalRibbonVertexShader,
        fragmentShader: helicalRibbonFragmentShader,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uAuroraShift: { value: 0 },
          uPhase: { value: idx * 3.14159 },
        },
      });
      this.ribbonMaterials.push(mat);

      const geo = create3DHelicalAuroraRibbonGeometry(phase, widthBias, 76, 14);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = 1;
      this.vortexGroup.add(mesh);
    });

    // 2. REAL 3D RAZOR-THIN ORGANIC EXPANDING ENERGY RING (delicate 2-3px thread expanding outward!)
    this.energyRingMat = new THREE.ShaderMaterial({
      vertexShader: energyRingVertexShader,
      fragmentShader: energyRingFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
        uAuroraShift: { value: 0 },
      },
    });
    this.energyRingMesh = new THREE.Mesh(createThinEnergyRingGeometry(160), this.energyRingMat);
    this.energyRingMesh.position.set(0, 4.9, 7.8);
    this.energyRingMesh.frustumCulled = false;
    this.energyRingMesh.renderOrder = 2;
    this.group.add(this.energyRingMesh);

    // 3. QUIET OPTICALLY PURE PEARLESCENT CORE STAR DEEP IN THE VORTEX CENTER
    this.corePearlMat = new THREE.ShaderMaterial({
      vertexShader: vortexCoreVertexShader,
      fragmentShader: vortexCoreFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uOpacity: { value: 0 },
        uAuroraShift: { value: 0 },
      },
    });
    this.corePearlMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), this.corePearlMat);
    this.corePearlMesh.position.set(0, 4.9, 4.2);
    this.corePearlMesh.renderOrder = 2;
    this.group.add(this.corePearlMesh);

    // 4. 86 REAL 3D HAIRLINE RADIAL SILVER WARP STREAKS FLYING ALONG THE Z TUNNEL!
    const streakCount = 86;
    const sPos = new Float32Array(streakCount * 2 * 3);
    const sZOff = new Float32Array(streakCount * 2);
    const sSpeed = new Float32Array(streakCount * 2);
    const sEnd = new Float32Array(streakCount * 2);

    for (let i = 0; i < streakCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 1.3 + Math.pow(Math.random(), 0.70) * 8.2;
      const x = Math.cos(ang) * rad * 1.25;
      const y = 4.9 + Math.sin(ang) * rad * 0.92;
      const zOff = Math.random();
      const spd = 0.55 + Math.random() * 0.85;

      // Head & tail vertices
      for (let e = 0; e < 2; e++) {
        const idx = i * 2 + e;
        sPos[idx * 3] = x;
        sPos[idx * 3 + 1] = y;
        sPos[idx * 3 + 2] = 0;
        sZOff[idx] = zOff;
        sSpeed[idx] = spd;
        sEnd[idx] = e;
      }
    }
    const streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    streakGeo.setAttribute('aZOffset', new THREE.BufferAttribute(sZOff, 1));
    streakGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sSpeed, 1));
    streakGeo.setAttribute('aEnd', new THREE.BufferAttribute(sEnd, 1));

    this.streaksMat = new THREE.ShaderMaterial({
      vertexShader: streaksVertexShader,
      fragmentShader: streaksFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
        uAuroraShift: { value: 0 },
      },
    });
    this.streaksLines = new THREE.LineSegments(streakGeo, this.streaksMat);
    this.streaksLines.frustumCulled = false;
    this.streaksLines.renderOrder = 2;
    this.group.add(this.streaksLines);

    // 5. 480 MULTI-SCALE SOFT-FOCUS BOKEH & 4-POINT DIAMOND STARS COALESCING INTO TREE
    const count = 480;
    const positions = new Float32Array(count * 3);
    const burstPos = new Float32Array(count * 3);
    const gatherPos = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const tiers = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const rPick = Math.random();
      const tier = rPick < 0.18 ? 0.0 : rPick < 0.44 ? 1.0 : 2.0;
      tiers[i] = tier;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const minRad = tier < 1.5 ? 1.8 : 0.9;
      const maxSpan = tier < 1.5 ? 9.4 : 8.2;
      const rad = minRad + Math.pow(Math.random(), 0.65) * maxSpan;

      burstPos[i3] = Math.sin(phi) * Math.cos(theta) * rad * 1.38;
      burstPos[i3 + 1] = Math.cos(phi) * rad * 0.86;
      burstPos[i3 + 2] = Math.sin(phi) * Math.sin(theta) * rad * 1.15;

      const hNorm = Math.random();
      const coneR = 3.55 * Math.pow(1.0 - hNorm, 0.9) * (0.35 + 0.72 * Math.random());
      const gAng = Math.random() * Math.PI * 2;
      gatherPos[i3] = Math.cos(gAng) * coneR;
      gatherPos[i3 + 1] = 0.4 + hNorm * 9.0;
      gatherPos[i3 + 2] = Math.sin(gAng) * coneR;

      if (tier < 0.5) {
        sizes[i] = 1.15 + Math.random() * 1.0;
      } else if (tier < 1.5) {
        sizes[i] = 1.05 + Math.random() * 1.2;
      } else {
        sizes[i] = 0.56 + Math.random() * 0.86;
      }
      phases[i] = Math.random() * Math.PI * 2;
    }

    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    bGeo.setAttribute('aBurstPos', new THREE.BufferAttribute(burstPos, 3));
    bGeo.setAttribute('aTreeGatherPos', new THREE.BufferAttribute(gatherPos, 3));
    bGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    bGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    bGeo.setAttribute('aTier', new THREE.BufferAttribute(tiers, 1));

    this.bokehMaterial = new THREE.ShaderMaterial({
      vertexShader: bokehStarsVertexShader,
      fragmentShader: bokehStarsFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
        uAuroraShift: { value: 0 },
      },
    });
    this.bokehPoints = new THREE.Points(bGeo, this.bokehMaterial);
    this.bokehPoints.frustumCulled = false;
    this.bokehPoints.renderOrder = 3;
    this.group.add(this.bokehPoints);
  }

  public setAspect(_aspect: number): void {
    // Pure 3D meshes inherit PerspectiveCamera aspect automatically!
  }

  public setPixelRatio(pr: number): void {
    this.bokehMaterial.uniforms.uPixelRatio.value = pr;
  }

  public update(elapsedTime: number): void {
    const showVortex = this.state.curtainIntensity > 0.003;
    const showBokeh =
      this.state.bokehOpacity > 0.003 && this.state.bokehProgress > 0.001 && this.state.bokehProgress < 0.999;

    this.vortexGroup.visible = showVortex;
    this.energyRingMesh.visible = showVortex;
    this.corePearlMesh.visible = showVortex;
    this.streaksLines.visible = showVortex;

    if (showVortex) {
      const prog = this.state.bokehProgress;
      // Gentle balanced 3D oblique cinema tilt + smooth twin-ribbon rotational opening!
      this.vortexGroup.rotation.x = 0.08 - prog * 0.04;
      this.vortexGroup.rotation.y = -0.14 + prog * 0.08;
      this.vortexGroup.rotation.z = -0.25 + prog * 1.65;
      const openScale = 0.85 + Math.pow(prog, 1.35) * 1.15;
      this.vortexGroup.scale.set(openScale, openScale, 1.0);

      this.ribbonMaterials.forEach((m) => {
        m.uniforms.uTime.value = elapsedTime;
        m.uniforms.uIntensity.value = this.state.curtainIntensity;
        m.uniforms.uAuroraShift.value = this.state.auroraShift;
      });

      // Thin organic energy ring expands cleanly outward (radius 0.55 -> 3.6) right around the pearl core!
      const ringScale = 0.65 + THREE.MathUtils.smoothstep(prog, 0.0, 0.85) * 3.2;
      this.energyRingMesh.scale.set(ringScale * 1.12, ringScale, 1.0);
      this.energyRingMesh.rotation.z = -prog * 0.45;
      const ringEnv =
        THREE.MathUtils.smoothstep(prog, 0.0, 0.12) * (1.0 - THREE.MathUtils.smoothstep(prog, 0.62, 0.94));
      this.energyRingMat.uniforms.uTime.value = elapsedTime;
      this.energyRingMat.uniforms.uProgress.value = prog;
      this.energyRingMat.uniforms.uOpacity.value = this.state.curtainIntensity * ringEnv;
      this.energyRingMat.uniforms.uAuroraShift.value = this.state.auroraShift;

      // Quiet central pearl star fades smoothly as the Aurora Tree ignites
      const pearlEnv = 1.0 - THREE.MathUtils.smoothstep(prog, 0.50, 0.88);
      this.corePearlMat.uniforms.uOpacity.value = this.state.curtainIntensity * pearlEnv;
      this.corePearlMat.uniforms.uAuroraShift.value = this.state.auroraShift;

      // 3D radial warp streaks
      this.streaksMat.uniforms.uTime.value = elapsedTime;
      this.streaksMat.uniforms.uProgress.value = prog;
      this.streaksMat.uniforms.uOpacity.value = this.state.curtainIntensity * (1.0 - THREE.MathUtils.smoothstep(prog, 0.60, 0.95));
      this.streaksMat.uniforms.uAuroraShift.value = this.state.auroraShift;
    }

    this.bokehPoints.visible = showBokeh;
    if (showBokeh) {
      this.bokehMaterial.uniforms.uTime.value = elapsedTime;
      this.bokehMaterial.uniforms.uProgress.value = this.state.bokehProgress;
      this.bokehMaterial.uniforms.uOpacity.value = this.state.bokehOpacity;
      this.bokehMaterial.uniforms.uAuroraShift.value = this.state.auroraShift;
    }
  }
}
