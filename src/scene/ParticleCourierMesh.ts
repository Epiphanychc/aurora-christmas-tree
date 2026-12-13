import * as THREE from 'three';

const courierParticleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;   // 0 = dispersed stardust, 1 = crisp sculpted Santa & Reindeer (summon)
  uniform float uDissolve; // 0 = intact sculpture, 1 = poetic bottom-to-top aurora firefly ascension exit!
  uniform float uPose;     // 0 = idle, 1 = gallop up ribbon, 2 = joyful run/glide down ribbon
  uniform float uHandReach;// 0 = normal ride, 1 = Santa reaches arm forward to pluck / hand orb to Girl!

  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSeed;
  attribute float aPart;   // 0 = body/santa/antlers, 1..4 = reindeer legs, 5 = cape/hat/reins, 6 = Santa reaching right arm!
  attribute vec3 aPivot;   // local joint pivot for articulated leg/arm animation

  varying vec3 vColor;
  varying float vAlpha;
  varying float vBokeh;

  void main() {
    vec3 pos = position;
    float origY = pos.y;

    // 1. Articulated GPU Leg & Body Motion
    float runWeight = clamp(1.0 - abs(uPose - 1.0), 0.0, 1.0);
    float slideWeight = clamp(uPose - 1.0, 0.0, 1.0);

    if (aPart >= 0.5 && aPart <= 4.5) {
      float stride = uTime * 19.0;
      float phaseSign = (aPart < 1.5 || aPart > 3.5) ? 1.0 : -1.0;
      float runAngle = sin(stride) * 0.68 * phaseSign;
      float isFront = step(aPart, 2.5);
      float slideAngle = mix(0.62, -0.68, isFront);
      float idleAngle = sin(uTime * 2.4 + aPart * 1.3) * 0.05;

      float ang = idleAngle * (1.0 - max(runWeight, slideWeight))
                + runAngle * runWeight
                + slideAngle * slideWeight;

      vec3 rel = pos - aPivot;
      float c = cos(ang);
      float s = sin(ang);
      pos.y = aPivot.y + rel.y * c - rel.z * s;
      pos.z = aPivot.z + rel.y * s + rel.z * c;
    } else if (aPart > 5.5) {
      float reach = clamp(uHandReach, 0.0, 1.0);
      vec3 rel = pos - aPivot;
      float ang = -reach * 0.65;
      float c = cos(ang);
      float s = sin(ang);
      pos.y = aPivot.y + rel.y * c - rel.z * s + reach * 0.04;
      pos.z = aPivot.z + rel.y * s + rel.z * c + reach * 0.14;
    } else if (aPart > 4.5) {
      float flutter = sin(uTime * 10.0 + aSeed * 12.0 - pos.z * 8.0) * (0.012 + 0.022 * max(runWeight, slideWeight));
      pos.x += flutter;
      pos.y += abs(flutter) * 0.5;
    }

    float gallopBob = abs(sin(uTime * 19.0)) * 0.055 * runWeight;
    pos.y += gallopBob;

    // 2. Magical Spiral Stardust Summon (uReveal: 0 -> 1)
    float rev = clamp(uReveal, 0.0, 1.0);
    float disperse = 1.0 - rev;
    float disperseSq = disperse * disperse;
    if (disperse > 0.001) {
      float swirlAng = disperse * (4.2 + aSeed * 3.5);
      float cs = cos(swirlAng);
      float sn = sin(swirlAng);
      vec2 xz = vec2(pos.x * cs - pos.z * sn, pos.x * sn + pos.z * cs);
      float expand = 1.0 + disperseSq * (1.4 + aSeed * 1.1);
      pos.x = xz.x * expand + sin(aSeed * 25.0 + uTime * 3.0) * disperseSq * 0.35;
      pos.z = xz.y * expand + cos(aSeed * 19.0 + uTime * 2.6) * disperseSq * 0.35;
      pos.y += disperseSq * (0.45 + aSeed * 0.95);
    }

    // 3. POETIC FAIRY-TALE EXIT: Bottom-to-Top Aurora Firefly Ascension (uDissolve: 0 -> 1)!
    // Hooves unravel FIRST into golden embers; crown antlers & Santa's hat linger a half-beat longer before ascending!
    float dis = clamp(uDissolve, 0.0, 1.0);
    float pDis = 0.0;
    if (dis > 0.001) {
      float hNorm = clamp(origY / 1.25, 0.0, 1.0);
      float delay = hNorm * 0.38 + aSeed * 0.22;
      pDis = smoothstep(delay, min(0.99, delay + 0.44), dis);

      // Silky helical Arctic night breeze curling upward into a ribbon of fireflies!
      float p2 = pDis * pDis;
      float ribbonAng = pDis * (2.6 + aSeed * 2.8) + aSeed * 6.2831;
      float windSpread = pDis * (0.18 + aSeed * 0.48) + p2 * 0.55;
      pos.x += cos(ribbonAng) * windSpread + sin(uTime * 2.8 + aSeed * 14.0) * pDis * 0.14;
      pos.z += sin(ribbonAng) * windSpread * 0.72 - p2 * 0.42;
      pos.y += pDis * (0.55 + aSeed * 0.75) + p2 * (1.25 + aSeed * 1.15);
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.2, -mvPos.z);
    float twinkle = 0.84 + 0.16 * sin(uTime * 7.2 + aSeed * 31.4);
    // Released fireflies stay fine & airy (no additive white blowout!) so individual gold/cyan/rose sparks shimmer clearly!
    float fireflySwell = 1.0 + sin(pDis * 3.14159) * (0.18 + aSeed * 0.28);
    float exitShrink = 1.0 - smoothstep(0.55, 1.0, pDis) * 0.55;
    gl_PointSize = clamp(
      aSize * uPixelRatio * (34.0 / dist) * (0.75 + 0.25 * rev) * fireflySwell * exitShrink,
      1.35,
      8.0
    );

    // Color metamorphosis during poetic exit: sculpture tones -> airy champagne-gold, arctic-cyan & rose fireflies!
    vec3 magicTint = mix(vec3(1.0, 0.90, 0.62), vec3(0.45, 0.96, 0.92), fract(aSeed * 7.3));
    vec3 baseCol = mix(magicTint * 1.12, aColor * twinkle, smoothstep(0.15, 0.85, rev));
    vec3 fireflyPalette = (aSeed < 0.40)
      ? vec3(1.00, 0.88, 0.56)   // warm champagne-gold ember
      : (aSeed < 0.74)
      ? vec3(0.38, 0.95, 0.92)   // arctic aurora cyan firefly
      : vec3(0.98, 0.58, 0.84);  // dreamcore rose stardust
    float sparkleTwinkle = 0.65 + 0.35 * sin(uTime * 13.0 + aSeed * 40.0);
    vColor = mix(baseCol, fireflyPalette * (0.72 + 0.28 * sparkleTwinkle), smoothstep(0.05, 0.50, pDis));

    // Soften additive density smoothly as particles release so zero white clump ever forms!
    float densityThin = mix(1.0, 0.38, smoothstep(0.04, 0.32, pDis));
    float exitAlpha = (1.0 - smoothstep(0.36, 1.0, pDis)) * densityThin;
    vAlpha = smoothstep(0.0, 0.35, rev) * exitAlpha * (0.86 + 0.14 * twinkle);
    vBokeh = smoothstep(0.12, 0.60, pDis);
  }
`;

const courierParticleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBokeh;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float halo = smoothstep(0.5, 0.05, d) * 0.34;
    // Delicate airy bokeh firefly dot + ultra-fine 4-point star glint!
    float softOrb = smoothstep(0.5, 0.14, d) * 0.42;
    float starGlint = (exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 4.8) + exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 4.8)) * 0.34;
    float shape = mix(core * 0.82 + halo, core * 0.72 + softOrb + starGlint, vBokeh);
    gl_FragColor = vec4(min(vColor * (0.88 + core * 0.28), vec3(1.08)), clamp(shape * vAlpha, 0.0, 0.88));
  }
`;

interface ParticleAcc {
  positions: number[];
  colors: number[];
  sizes: number[];
  seeds: number[];
  parts: number[];
  pivots: number[];
}

function pushPoint(
  acc: ParticleAcc,
  x: number,
  y: number,
  z: number,
  col: THREE.Color,
  size: number,
  part = 0,
  px = 0,
  py = 0,
  pz = 0
): void {
  acc.positions.push(x, y, z);
  acc.colors.push(col.r, col.g, col.b);
  acc.sizes.push(size);
  acc.seeds.push(Math.random());
  acc.parts.push(part);
  acc.pivots.push(px, py, pz);
}

/**
 * Samples points densely on the surface shell of an oriented ellipsoid for crisp 3D sculptural volume.
 */
function sampleEllipsoid(
  acc: ParticleAcc,
  count: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number,
  colA: THREE.Color,
  colB: THREE.Color,
  sizeMin: number,
  sizeMax: number,
  part = 0,
  pivot: [number, number, number] = [0, 0, 0],
  rotX = 0
): void {
  const tmp = new THREE.Color();
  const cX = Math.cos(rotX);
  const sX = Math.sin(rotX);
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.acos(2 * Math.random() - 1);
    const shell = 0.84 + Math.random() * 0.16;
    const lx = Math.sin(v) * Math.cos(u) * rx * shell;
    const ly = Math.cos(v) * ry * shell;
    const lz = Math.sin(v) * Math.sin(u) * rz * shell;

    const ryPos = ly * cX - lz * sX;
    const rzPos = ly * sX + lz * cX;

    tmp.copy(colA).lerp(colB, Math.random());
    pushPoint(
      acc,
      cx + lx,
      cy + ryPos,
      cz + rzPos,
      tmp,
      sizeMin + Math.random() * (sizeMax - sizeMin),
      part,
      pivot[0],
      pivot[1],
      pivot[2]
    );
  }
}

/**
 * Samples fine sculptural particles along a 3D CatmullRomCurve3 tube with smooth tapered radius.
 */
function sampleTubeCurve(
  acc: ParticleAcc,
  pts: THREE.Vector3[],
  count: number,
  rStart: number,
  rEnd: number,
  colStart: THREE.Color,
  colEnd: THREE.Color,
  sizeMin: number,
  sizeMax: number,
  part = 0,
  pivot: [number, number, number] = [0, 0, 0]
): void {
  const curve = new THREE.CatmullRomCurve3(pts);
  const pos = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const t = Math.random();
    curve.getPoint(t, pos);
    curve.getTangent(t, tangent).normalize();

    if (Math.abs(tangent.dot(up)) > 0.94) {
      normal.set(1, 0, 0).cross(tangent).normalize();
    } else {
      normal.copy(up).cross(tangent).normalize();
    }
    binormal.copy(tangent).cross(normal).normalize();

    const r = THREE.MathUtils.lerp(rStart, rEnd, t) * (0.76 + Math.random() * 0.24);
    const ang = Math.random() * Math.PI * 2;
    const ox = (normal.x * Math.cos(ang) + binormal.x * Math.sin(ang)) * r;
    const oy = (normal.y * Math.cos(ang) + binormal.y * Math.sin(ang)) * r;
    const oz = (normal.z * Math.cos(ang) + binormal.z * Math.sin(ang)) * r;

    tmpCol.copy(colStart).lerp(colEnd, t);
    pushPoint(
      acc,
      pos.x + ox,
      pos.y + oy,
      pos.z + oz,
      tmpCol,
      sizeMin + Math.random() * (sizeMax - sizeMin),
      part,
      pivot[0],
      pivot[1],
      pivot[2]
    );
  }
}

/**
 * High-Detail ~4,300-Particle 3D Living Hologram Sculpture of Mini Santa Claus riding his
 * Golden-Antlered Leaping Reindeer!
 * - Only materializes in a spiral of golden-aurora stardust when a Memory Crystal Orb is clicked!
 * - Articulated galloping legs, multi-branching champagne-gold antlers, glowing Rudolph ruby nose,
 *   velvet saddle, golden reins, Santa's crimson coat, flowing white beard, billowing cape & pom-pom hat!
 */
export class ParticleCourierMesh {
  public readonly points: THREE.Points;
  public readonly material: THREE.ShaderMaterial;

  constructor(pixelRatio: number) {
    const acc: ParticleAcc = {
      positions: [],
      colors: [],
      sizes: [],
      seeds: [],
      parts: [],
      pivots: [],
    };

    // Curated fairytale stardust color palette (rich luminous clarity without harsh bloom clipping)
    const cDeerWarm = new THREE.Color('#d89362');
    const cDeerGold = new THREE.Color('#f0bc88');
    const cDeerBelly = new THREE.Color('#fae4cc');
    const cHoofDark = new THREE.Color('#543528');
    const cAntlerGold = new THREE.Color('#ffe599');
    const cAntlerTip = new THREE.Color('#fff7d6');
    const cRubyNose = new THREE.Color('#ff3868');
    const cSantaRed = new THREE.Color('#eb2f52');
    const cSantaDeepRed = new THREE.Color('#b8193b');
    const cSnowFur = new THREE.Color('#fff6f2');
    const cSkinWarm = new THREE.Color('#ffdcc8');
    const cBeltDark = new THREE.Color('#2c2438');
    const cCyanSpark = new THREE.Color('#6ef5eb');

    // =========================================================================
    // 1. SCULPTED GOLDEN-ANTLERED REINDEER (~2,650 crisp particles, facing +Z!)
    // =========================================================================

    // Proud sculpted chest, tapered waist & rounded hindquarters (anatomical spine curve!)
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0, 0.43, -0.28), // rump
        new THREE.Vector3(0, 0.40, -0.10), // slim waist
        new THREE.Vector3(0, 0.43, 0.12),  // deep chest
        new THREE.Vector3(0, 0.47, 0.25),  // breastbone
      ],
      480,
      0.135,
      0.15,
      cDeerWarm,
      cDeerGold,
      0.85,
      1.35
    );
    // Creamy fawn underbelly highlight
    sampleEllipsoid(acc, 140, 0, 0.34, 0.02, 0.11, 0.065, 0.23, cDeerBelly, cDeerGold, 0.75, 1.15);

    // Gracefully arched muscular neck (curving smoothly up & forward)
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0, 0.46, 0.20),
        new THREE.Vector3(0, 0.60, 0.27),
        new THREE.Vector3(0, 0.74, 0.32),
      ],
      280,
      0.11,
      0.068,
      cDeerWarm,
      cDeerGold,
      0.82,
      1.32
    );

    // Sculpted deer head + slender tapered muzzle + forehead crown
    sampleEllipsoid(acc, 190, 0, 0.78, 0.35, 0.082, 0.078, 0.105, cDeerGold, cDeerWarm, 0.82, 1.28);
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0, 0.77, 0.39),
        new THREE.Vector3(0, 0.74, 0.49),
        new THREE.Vector3(0, 0.73, 0.54),
      ],
      120,
      0.062,
      0.036,
      cDeerGold,
      cDeerBelly,
      0.75,
      1.15
    );

    // Glowing Rudolph ruby-star nose!
    sampleEllipsoid(acc, 72, 0, 0.74, 0.565, 0.036, 0.034, 0.034, cRubyNose, new THREE.Color('#ff8aa6'), 1.05, 1.65);

    // Alert pointed sculpted ears
    [-1, 1].forEach((side) => {
      sampleTubeCurve(
        acc,
        [
          new THREE.Vector3(side * 0.06, 0.83, 0.31),
          new THREE.Vector3(side * 0.12, 0.89, 0.29),
          new THREE.Vector3(side * 0.15, 0.92, 0.28),
        ],
        48,
        0.028,
        0.010,
        cDeerWarm,
        cDeerBelly,
        0.7,
        1.05
      );
    });

    // ORNATE MULTI-BRANCHING CHAMPAGNE-GOLD ANTLERS (sweeping 3D royal crown!)
    [-1, 1].forEach((side) => {
      // Sweeping main beam curving back, outward & upward
      sampleTubeCurve(
        acc,
        [
          new THREE.Vector3(side * 0.045, 0.84, 0.34),
          new THREE.Vector3(side * 0.11, 0.96, 0.30),
          new THREE.Vector3(side * 0.19, 1.08, 0.26),
          new THREE.Vector3(side * 0.23, 1.20, 0.31),
        ],
        150,
        0.018,
        0.008,
        cAntlerGold,
        cAntlerTip,
        0.92,
        1.50
      );
      // Forward brow tine
      sampleTubeCurve(
        acc,
        [
          new THREE.Vector3(side * 0.085, 0.92, 0.32),
          new THREE.Vector3(side * 0.12, 0.99, 0.40),
          new THREE.Vector3(side * 0.11, 1.05, 0.44),
        ],
        65,
        0.013,
        0.006,
        cAntlerGold,
        cAntlerTip,
        0.85,
        1.35
      );
      // Mid bez tine
      sampleTubeCurve(
        acc,
        [
          new THREE.Vector3(side * 0.15, 1.02, 0.28),
          new THREE.Vector3(side * 0.23, 1.09, 0.35),
          new THREE.Vector3(side * 0.26, 1.15, 0.38),
        ],
        65,
        0.013,
        0.006,
        cAntlerGold,
        cAntlerTip,
        0.85,
        1.35
      );
      // Upper crown fork
      sampleTubeCurve(
        acc,
        [
          new THREE.Vector3(side * 0.20, 1.12, 0.28),
          new THREE.Vector3(side * 0.27, 1.21, 0.24),
        ],
        48,
        0.011,
        0.006,
        cAntlerGold,
        cAntlerTip,
        0.82,
        1.32
      );
    });

    // Fluffy upturned snow-white tail
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0, 0.46, -0.32),
        new THREE.Vector3(0, 0.54, -0.38),
        new THREE.Vector3(0, 0.60, -0.37),
      ],
      68,
      0.044,
      0.022,
      cDeerWarm,
      cSnowFur,
      0.85,
      1.35
    );

    // 4 ARTICULATED SCULPTED LEGS (upper thigh -> slender knee -> cannon bone -> dark hoof!)
    const legSpecs: Array<{ part: number; x: number; z: number; isFront: boolean }> = [
      { part: 1, x: -0.092, z: 0.18, isFront: true },  // Front-Left
      { part: 2, x: 0.092, z: 0.18, isFront: true },   // Front-Right
      { part: 3, x: -0.095, z: -0.22, isFront: false }, // Back-Left
      { part: 4, x: 0.095, z: -0.22, isFront: false },  // Back-Right
    ];
    legSpecs.forEach(({ part, x, z, isFront }) => {
      const pivot: [number, number, number] = [x, 0.36, z];
      const pts = isFront
        ? [
            new THREE.Vector3(x, 0.36, z),
            new THREE.Vector3(x, 0.22, z + 0.02),
            new THREE.Vector3(x, 0.08, z + 0.01),
            new THREE.Vector3(x, 0.02, z + 0.03),
          ]
        : [
            new THREE.Vector3(x, 0.38, z),
            new THREE.Vector3(x, 0.24, z - 0.04),
            new THREE.Vector3(x, 0.10, z - 0.01),
            new THREE.Vector3(x, 0.02, z + 0.01),
          ];
      sampleTubeCurve(acc, pts, 145, 0.048, 0.020, cDeerWarm, cDeerGold, 0.78, 1.20, part, pivot);
      sampleEllipsoid(acc, 28, x, 0.02, z + (isFront ? 0.03 : 0.01), 0.026, 0.022, 0.032, cHoofDark, cAntlerGold, 0.78, 1.15, part, pivot);
    });

    // Festive Crimson Saddle Cloth + Golden Trim + Jingle-Bell Neck Collar + Luminous Golden Reins!
    sampleEllipsoid(acc, 165, 0, 0.45, -0.03, 0.165, 0.10, 0.155, cSantaRed, cSantaDeepRed, 0.85, 1.30);
    // Gold saddle border
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pushPoint(acc, Math.cos(a) * 0.168, 0.41 + Math.sin(a * 2) * 0.015, -0.03 + Math.sin(a) * 0.155, cAntlerGold, 1.15);
    }
    // Jingle-bell collar around base of neck
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const isBell = i % 10 === 0;
      pushPoint(
        acc,
        Math.cos(a) * 0.115,
        0.53 + Math.sin(a) * 0.03,
        0.24 + Math.sin(a) * 0.105,
        isBell ? cAntlerTip : cSantaRed,
        isBell ? 1.75 : 1.05
      );
    }
    // Luminous golden reins sweeping from reindeer's muzzle back to Santa's hands!
    [-1, 1].forEach((side) => {
      sampleTubeCurve(
        acc,
        [
          new THREE.Vector3(side * 0.04, 0.73, 0.48),
          new THREE.Vector3(side * 0.13, 0.68, 0.25),
          new THREE.Vector3(side * 0.12, 0.76, 0.05),
        ],
        52,
        0.008,
        0.008,
        cAntlerGold,
        cCyanSpark,
        0.75,
        1.15,
        5
      );
    });

    // =========================================================================
    // 2. SCULPTED MINI SANTA CLAUS RIDING IN THE SADDLE (~1,650 crisp particles!)
    // =========================================================================
    // Seated crimson velvet coat body
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0, 0.54, -0.04),
        new THREE.Vector3(0, 0.68, -0.03),
        new THREE.Vector3(0, 0.84, -0.02),
      ],
      380,
      0.165,
      0.115,
      cSantaDeepRed,
      cSantaRed,
      0.88,
      1.38
    );

    // Flowing billowing Santa velvet cape trailing dramatically behind him!
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0, 0.82, -0.08),
        new THREE.Vector3(0, 0.72, -0.24),
        new THREE.Vector3(0, 0.65, -0.40),
      ],
      220,
      0.11,
      0.18,
      cSantaRed,
      cSantaDeepRed,
      0.82,
      1.30,
      5
    );

    // Snowy-white plush fur coat hem & front trim + black belt + bright gold buckle
    for (let i = 0; i < 84; i++) {
      const a = (i / 84) * Math.PI * 2;
      pushPoint(acc, Math.cos(a) * 0.168, 0.545 + (Math.random() - 0.5) * 0.025, -0.04 + Math.sin(a) * 0.158, cSnowFur, 1.22);
    }
    for (let i = 0; i < 56; i++) {
      const a = (i / 56) * Math.PI * 2;
      const isBuckle = Math.abs(a - Math.PI * 0.5) < 0.24;
      pushPoint(
        acc,
        Math.cos(a) * 0.148,
        0.655,
        -0.03 + Math.sin(a) * 0.142,
        isBuckle ? cAntlerTip : cBeltDark,
        isBuckle ? 1.55 : 1.05
      );
    }

    // Santa's arms: Left arm holding golden reins, Right arm raised joyfully!
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(-0.12, 0.80, -0.02),
        new THREE.Vector3(-0.15, 0.75, 0.05),
        new THREE.Vector3(-0.12, 0.76, 0.11),
      ],
      90,
      0.045,
      0.035,
      cSantaRed,
      cSnowFur,
      0.82,
      1.20
    );
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0.12, 0.80, -0.02),
        new THREE.Vector3(0.16, 0.88, 0.06),
        new THREE.Vector3(0.14, 0.94, 0.14),
      ],
      110,
      0.045,
      0.036,
      cSantaRed,
      cSnowFur,
      0.85,
      1.26,
      6,
      [0.12, 0.80, -0.02]
    );

    // Santa's jolly warm face + full lush flowing white beard & mustache!
    sampleEllipsoid(acc, 130, 0, 0.93, -0.01, 0.092, 0.092, 0.090, cSkinWarm, new THREE.Color('#ffbca8'), 0.85, 1.25);
    sampleEllipsoid(acc, 190, 0, 0.85, 0.055, 0.096, 0.105, 0.068, cSnowFur, new THREE.Color('#eef6ff'), 0.92, 1.38);
    // Curled mustache wings
    [-1, 1].forEach((side) => {
      sampleEllipsoid(acc, 32, side * 0.042, 0.90, 0.082, 0.042, 0.020, 0.024, cSnowFur, cSnowFur, 0.85, 1.20);
    });

    // Fluffy white Santa hat brim + sweeping bent crimson velvet hat + floating snow pom-pom!
    for (let i = 0; i < 84; i++) {
      const a = (i / 84) * Math.PI * 2;
      pushPoint(acc, Math.cos(a) * 0.102, 1.00 + (Math.random() - 0.5) * 0.022, -0.01 + Math.sin(a) * 0.102, cSnowFur, 1.25);
    }
    sampleTubeCurve(
      acc,
      [
        new THREE.Vector3(0, 1.01, -0.01),
        new THREE.Vector3(0, 1.13, -0.04),
        new THREE.Vector3(0.02, 1.21, -0.13),
        new THREE.Vector3(0.04, 1.18, -0.22),
      ],
      195,
      0.098,
      0.018,
      cSantaRed,
      cSantaDeepRed,
      0.85,
      1.32,
      5
    );
    sampleEllipsoid(acc, 72, 0.04, 1.17, -0.24, 0.046, 0.046, 0.046, cSnowFur, cAntlerTip, 1.0, 1.55, 5);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(acc.positions, 3));
    geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(acc.colors, 3));
    geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(acc.sizes, 1));
    geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(acc.seeds, 1));
    geometry.setAttribute('aPart', new THREE.Float32BufferAttribute(acc.parts, 1));
    geometry.setAttribute('aPivot', new THREE.Float32BufferAttribute(acc.pivots, 3));

    this.material = new THREE.ShaderMaterial({
      vertexShader: courierParticleVertexShader,
      fragmentShader: courierParticleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uReveal: { value: 0 },
        uDissolve: { value: 0 },
        uPose: { value: 0 },
        uHandReach: { value: 0 },
      },
    });

    this.points = new THREE.Points(geometry, this.material);
    this.points.frustumCulled = false;
    // Render after solid gift boxes & tree particles -> strictly accurate perspective depth with ZERO gift-box overdraw!
    this.points.renderOrder = 4;
  }

  public setPixelRatio(pr: number): void {
    this.material.uniforms.uPixelRatio.value = pr;
  }

  public setReveal(reveal: number): void {
    this.material.uniforms.uReveal.value = reveal;
  }

  public setDissolve(dissolve: number): void {
    this.material.uniforms.uDissolve.value = dissolve;
  }

  public setPose(pose: number): void {
    this.material.uniforms.uPose.value = pose;
  }

  public setHandReach(reach: number): void {
    this.material.uniforms.uHandReach.value = reach;
  }

  public update(elapsedTime: number): void {
    this.material.uniforms.uTime.value = elapsedTime;
  }
}
