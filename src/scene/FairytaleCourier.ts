import * as THREE from 'three';
import gsap from 'gsap';
import { ParticleCourierMesh } from './ParticleCourierMesh';

const trailVertexShader = /* glsl */ `
  uniform float uPixelRatio;
  attribute float aFrac;
  attribute float aSize;
  varying float vFrac;
  void main() {
    vFrac = aFrac;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.2, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (44.0 / dist), 1.5, 14.0);
  }
`;

const trailFragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uSliding;
  varying float vFrac;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float core = exp(-r * r * 30.0);
    float fade = vFrac * vFrac;
    vec3 cGold = vec3(1.00, 0.90, 0.65);
    vec3 cCyan = vec3(0.45, 0.96, 0.92);
    vec3 cRose = vec3(1.00, 0.64, 0.86);
    vec3 col = mix(mix(cRose, cGold, vFrac), mix(cCyan, cGold, vFrac), uSliding);
    gl_FragColor = vec4(min(col * (0.95 + core * 0.7), vec3(1.6)), core * fade * uOpacity);
  }
`;

const orbBloomVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const orbBloomFragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float core = exp(-r * r * 26.0) * 0.48;
    float halo = exp(-r * r * 5.2) * 0.28;
    float rayH = exp(-abs(p.y) * 30.0) * exp(-abs(p.x) * 3.0) * 0.52;
    float rayV = exp(-abs(p.x) * 30.0) * exp(-abs(p.y) * 3.0) * 0.52;
    float dr = (r - 0.58) * 20.0;
    float ring = exp(-(dr * dr)) * 0.42;
    vec3 col = mix(vec3(0.45, 0.95, 0.92), vec3(1.0, 0.88, 0.68), 0.5 + 0.5 * sin(uTime * 3.0 + r * 4.0));
    col = mix(col, vec3(1.0, 0.96, 0.99), clamp(core * 0.6, 0.0, 1.0));
    float lum = core + halo + rayH + rayV + ring;
    gl_FragColor = vec4(min(col * lum, vec3(1.05)), clamp(lum * smoothstep(1.0, 0.65, r) * uOpacity, 0.0, 0.82));
  }
`;

const whistleWaveFragmentShader = /* glsl */ `
  uniform float uProgress;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float r1 = 0.14 + uProgress * 0.78;
    float r2 = 0.06 + max(0.0, uProgress - 0.26) * 0.80;
    float d1 = (r - r1) * 28.0;
    float d2 = (r - r2) * 30.0;
    float ring1 = exp(-(d1 * d1)) * smoothstep(1.0, 0.14, uProgress);
    float ring2 = exp(-(d2 * d2)) * smoothstep(0.26, 0.38, uProgress) * smoothstep(1.0, 0.28, uProgress);
    vec3 col = mix(vec3(1.0, 0.88, 0.58), vec3(0.45, 0.94, 0.92), smoothstep(0.14, 0.85, r));
    float lum = ring1 * 0.62 + ring2 * 0.48;
    gl_FragColor = vec4(min(col * lum, vec3(0.76)), clamp(lum * uOpacity, 0.0, 0.78));
  }
`;

const carriedRimVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const carriedRimFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    float ndotv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.8);
    vec3 rimCol = mix(
      vec3(0.36, 0.92, 0.88),
      vec3(0.95, 0.56, 0.84),
      0.5 + 0.5 * sin(uTime * 1.8 + vLocalPos.y * 8.0)
    );
    // Clamped cleanly below bloom threshold -> razor-crisp crystal glass rim with ZERO light pollution!
    gl_FragColor = vec4(min(rimCol * 0.88, vec3(0.72)), clamp(fresnel * 0.76, 0.0, 0.78));
  }
`;

/**
 * Evaluates a point strictly ON one of the two visible champagne-gold spiral garland ribbons
 * of the Aurora Christmas Tree (matching AuroraTreeSystem.ts turns=5.5 & scalloped sag 1:1!).
 */
function sampleExactGoldenRibbon(
  t: number,
  strandOffset: number,
  treeRotY: number,
  out: THREE.Vector3
): THREE.Vector3 {
  const baseRadius = 3.45;
  const treeHeight = 9.05;
  const turns = 5.5;
  const localAngle = t * Math.PI * 2 * turns + strandOffset;
  const envR = baseRadius * Math.pow(Math.max(0.04, 1.0 - t * 0.94), 0.92) + 0.22;
  const sag = -0.22 * (1.0 - Math.abs(Math.sin(localAngle * 3.5))) * (1.0 - t * 0.65);
  // Three.js Y-rotation maps (cos a, 0, sin a) -> (cos(a - rotY), 0, sin(a - rotY))
  const worldAngle = localAngle - treeRotY;
  const y = 0.62 + t * (treeHeight - 0.55) + sag;
  out.set(Math.cos(worldAngle) * envR, y, Math.sin(worldAngle) * envR);
  return out;
}

/**
 * Builds a silky, smooth, tapered ribbon-like 3D hair lock along a CatmullRomCurve3!
 * Replaces spiky cones & uniform cylinders with true Nendoroid / Pop-Mart sculpted hair strands.
 */
function createTaperedHairStrand(
  pts: THREE.Vector3[],
  rStart: number,
  rMid: number,
  rEnd: number,
  flatness = 0.58,
  tubularSegs = 14,
  radialSegs = 10
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(pts);
  const frames = curve.computeFrenetFrames(tubularSegs, false);

  const positions: number[] = [];
  const indices: number[] = [];
  const center = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    curve.getPointAt(t, center);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Smooth bell-tapered hair lock thickness (full at root/mid, silky fine tip!)
    const r =
      t < 0.42
        ? THREE.MathUtils.lerp(rStart, rMid, Math.sin((t / 0.42) * Math.PI * 0.5))
        : THREE.MathUtils.lerp(rMid, rEnd, Math.pow((t - 0.42) / 0.58, 1.35));

    for (let j = 0; j <= radialSegs; j++) {
      const ang = (j / radialSegs) * Math.PI * 2;
      const cosA = Math.cos(ang) * r * 1.28;
      const sinA = Math.sin(ang) * r * flatness;
      vertex
        .copy(center)
        .addScaledVector(N, sinA)
        .addScaledVector(B, cosA);
      positions.push(vertex.x, vertex.y, vertex.z);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted chibi-porcelain head profile (soft full cheeks + gently tapered jawline & delicate chin!).
 */
function createPorcelainHeadGeometry(radius: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const theta = (t - 0.5) * Math.PI;
    let r = Math.cos(theta) * radius;
    const y = Math.sin(theta) * radius * 0.97;
    if (t < 0.42) {
      const k = t / 0.42;
      r *= 0.85 + 0.15 * Math.sin(k * Math.PI * 0.5);
    } else if (t < 0.62) {
      r *= 1.02;
    }
    pts.push(new THREE.Vector2(Math.max(0.001, r), y));
  }
  return new THREE.LatheGeometry(pts, 32);
}

/**
 * Builds a clean anatomical limb segment spanning directly from point A to point B!
 */
function createLimbSegment(
  from: THREE.Vector3,
  to: THREE.Vector3,
  rTop: number,
  rBot: number,
  mat: THREE.Material
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, 14);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(from).add(to).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.normalize());
  return mesh;
}

interface FaceMaterials {
  skin: THREE.Material;
  iris: THREE.Material;
  lash: THREE.Material;
  catchlight: THREE.Material;
  blush: THREE.Material;
  lip: THREE.Material;
  brow: THREE.Material;
}

/**
 * Sculpts an expressive Pop-Mart / Pixar-inspired porcelain figurine face with layered eyes,
 * pearl specular catchlights, curved eyelashes, arched brows, dainty nose, cheek blush & gentle smile!
 */
function addPorcelainFaceDetails(
  parent: THREE.Group,
  headY: number,
  headR: number,
  isGirl: boolean,
  mats: FaceMaterials
): void {
  const zFace = headR * 0.92;
  const eyeX = headR * 0.34;
  const eyeY = headY - headR * 0.05;

  // Sculpted ears tucked naturally beneath side locks
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(headR * 0.15, 12, 10), mats.skin);
    ear.scale.set(0.55, 0.92, 0.62);
    ear.position.set(side * headR * 0.94, headY - headR * 0.07, -headR * 0.04);
    parent.add(ear);
  });

  // Layered Expressive Eyes + Curved Eyelashes + Pearl Specular Catchlights
  [-1, 1].forEach((side) => {
    const ex = side * eyeX;
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(ex, eyeY, zFace);
    eyeGroup.rotation.y = side * 0.24;

    const irisR = headR * (isGirl ? 0.162 : 0.142);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(irisR, 16, 14), mats.iris);
    iris.scale.set(0.92, 1.12, 0.42);
    eyeGroup.add(iris);

    const lash = new THREE.Mesh(
      new THREE.TorusGeometry(irisR * 1.02, headR * (isGirl ? 0.026 : 0.020), 8, 16, Math.PI * 0.92),
      mats.lash
    );
    lash.rotation.z = 0.12;
    lash.position.set(0, irisR * 0.14, irisR * 0.32);
    eyeGroup.add(lash);

    if (isGirl) {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(headR * 0.020, headR * 0.070, 6), mats.lash);
      wing.position.set(side * irisR * 0.98, irisR * 0.42, irisR * 0.22);
      wing.rotation.z = -side * 0.85;
      eyeGroup.add(wing);
    }

    const catchMain = new THREE.Mesh(new THREE.SphereGeometry(irisR * 0.32, 10, 10), mats.catchlight);
    catchMain.scale.set(1.0, 1.0, 0.45);
    catchMain.position.set(-irisR * 0.28, irisR * 0.34, irisR * 0.42);
    eyeGroup.add(catchMain);

    const catchSub = new THREE.Mesh(new THREE.SphereGeometry(irisR * 0.16, 8, 8), mats.catchlight);
    catchSub.scale.set(1.0, 1.0, 0.45);
    catchSub.position.set(irisR * 0.24, -irisR * 0.30, irisR * 0.40);
    eyeGroup.add(catchSub);

    const brow = new THREE.Mesh(
      new THREE.TorusGeometry(irisR * 1.15, headR * 0.016, 6, 14, Math.PI * 0.58),
      mats.brow
    );
    brow.rotation.z = Math.PI * 0.21;
    brow.position.set(0, irisR * 1.12, irisR * 0.12);
    eyeGroup.add(brow);

    parent.add(eyeGroup);

    const blush = new THREE.Mesh(new THREE.SphereGeometry(headR * (isGirl ? 0.15 : 0.115), 12, 10), mats.blush);
    blush.scale.set(1.25, 0.65, 0.22);
    blush.position.set(side * headR * 0.54, headY - headR * 0.25, headR * 0.82);
    blush.rotation.y = side * 0.42;
    parent.add(blush);
  });

  // Dainty porcelain nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(headR * 0.055, 12, 10), mats.skin);
  nose.scale.set(0.95, 0.85, 1.15);
  nose.position.set(0, headY - headR * 0.17, headR * 0.99);
  parent.add(nose);

  // Warm gentle curved rose smile
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(headR * 0.15, headR * 0.018, 8, 16, Math.PI * 0.72),
    mats.lip
  );
  smile.rotation.z = Math.PI + Math.PI * 0.14;
  smile.position.set(0, headY - headR * 0.25, headR * 0.935);
  parent.add(smile);
}

/**
 * Fairytale Hand-Holding Couple Figurines + Whistle-Summoned Particle Santa & Reindeer!
 * - First Heart -> Tree return reveals ONLY the refined Boy & Girl holding hands on the snow clearing.
 * - Clicking any Memory Crystal Orb triggers:
 *   0. Boy raises hand to whistle -> sonic rings + melodic whistle summon Particle Santa & Golden-Antlered Reindeer!
 *   1. Dedicated smooth per-orb ribbon path UP the tree at a calm, readable galloping pace (no dizzying spinning!).
 *   2. Reindeer pauses beside the orb -> Mini Santa reaches out and plucks the crystal orb into his hand!
 *   3. Dedicated graceful ribbon path BACK DOWN to the clearing with the orb gleaming in Santa's hand!
 *   4. Santa reaches out and passes the orb directly into the Girl's raised hand!
 *   5. Santa & Reindeer dissolve TOGETHER into rising aurora stardust -> THEN the orb blooms open into the Polaroid!
 */
export class FairytaleCourier {
  public readonly group = new THREE.Group();

  private readonly coupleGroup = new THREE.Group();
  private readonly boyGroup = new THREE.Group();
  private readonly girlGroup = new THREE.Group();
  private readonly girlOuterArm = new THREE.Group();
  private readonly boyOuterArm = new THREE.Group();
  private readonly coupleMaterials: THREE.MeshPhysicalMaterial[] = [];
  private readonly catchlightMat: THREE.MeshBasicMaterial;
  private readonly lanternGlowMat: THREE.MeshBasicMaterial;
  private readonly clearingGlowMat: THREE.ShaderMaterial;
  private readonly handHeartMat: THREE.ShaderMaterial;
  private readonly handHeartPlane: THREE.Mesh;
  private readonly whistleWaveMat: THREE.ShaderMaterial;
  private readonly whistleWavePlane: THREE.Mesh;
  private readonly coupleSpotLight: THREE.PointLight;

  private readonly courierGroup = new THREE.Group();
  private readonly particleCourier: ParticleCourierMesh;
  private readonly carriedOrbGroup = new THREE.Group();
  private readonly carriedOrbRimMat: THREE.ShaderMaterial;
  private readonly carriedOrbCoreGem: THREE.Mesh;
  private readonly carriedOrbGalaxy: THREE.Points;
  private readonly carriedOrbBloomMat: THREE.ShaderMaterial;
  private readonly carriedOrbPlane: THREE.Mesh;

  private readonly trailPoints: THREE.Points;
  private readonly trailPositions: Float32Array;
  private readonly trailMat: THREE.ShaderMaterial;
  private readonly trailHistory: THREE.Vector3[] = [];
  private readonly trailLen = 58;

  public isCoupleUnlocked = false;
  public isFetching = false;

  private coupleReveal = 0;
  private courierReveal = 0;
  private courierDissolve = 0;
  private courierPoseVal = 0;
  private santaHandReachVal = 0;
  private courierPose: 'idle' | 'whistle' | 'summon' | 'run_up' | 'pluck' | 'slide_down' | 'deliver' | 'dissolve' | 'bloom' = 'idle';
  private girlReceiveAmount = 0;
  private boyWhistleAmount = 0;
  private boyLookUpAmount = 0;
  private finalePointTarget = 0;
  private finalePointAmount = 0;

  private readonly summonCourierPos = new THREE.Vector3(1.42, 0.08, 2.55);
  private readonly girlReceiveWorldPos = new THREE.Vector3(0.58, 0.88, 2.96);
  private readonly santaLocalHandOffset = new THREE.Vector3(0.18, 1.18, 0.24);
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private readonly tmpVecC = new THREE.Vector3();
  private readonly tmpHandWorld = new THREE.Vector3();

  constructor(envMap: THREE.Texture, pixelRatio: number) {
    const makeMat = (
      hex: string,
      opts: {
        roughness?: number;
        metalness?: number;
        emissive?: string;
        emissiveIntensity?: number;
        sheen?: number;
        sheenColor?: string;
        clearcoat?: number;
      } = {}
    ) => {
      const m = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(hex),
        emissive: new THREE.Color(opts.emissive ?? hex),
        emissiveIntensity: opts.emissiveIntensity ?? 0.14,
        roughness: opts.roughness ?? 0.62,
        metalness: opts.metalness ?? 0.04,
        sheen: opts.sheen ?? 0.65,
        sheenRoughness: 0.48,
        sheenColor: new THREE.Color(opts.sheenColor ?? '#fff0f6'),
        clearcoat: opts.clearcoat ?? 0.12,
        envMap,
        envMapIntensity: 0.50,
        transparent: true,
        opacity: 0,
      });
      this.coupleMaterials.push(m);
      return m;
    };

    // =========================================================================
    // 1. REFINED HAND-HOLDING BOY & GIRL PORCELAIN FIGURINES
    // =========================================================================
    this.coupleGroup.position.set(0, 0.04, 2.75);
    this.coupleGroup.visible = false;
    this.group.add(this.coupleGroup);

    const skinMat = makeMat('#ecc4ae', { roughness: 0.52, emissive: '#784e3d', emissiveIntensity: 0.07, sheen: 0.25, clearcoat: 0.15 });
    const boyIrisMat = makeMat('#1a2342', { roughness: 0.12, emissive: '#0e1630', emissiveIntensity: 0.15, clearcoat: 1.0 });
    const girlIrisMat = makeMat('#2a1c3b', { roughness: 0.12, emissive: '#1d1030', emissiveIntensity: 0.16, clearcoat: 1.0 });
    const lashMat = makeMat('#1b121c', { roughness: 0.42, emissive: '#100a12', emissiveIntensity: 0.06 });
    const blushMat = makeMat('#ea8fa8', { roughness: 0.72, emissive: '#b55678', emissiveIntensity: 0.10 });
    const lipMat = makeMat('#d46d7a', { roughness: 0.45, emissive: '#943c4a', emissiveIntensity: 0.10 });
    this.catchlightMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 });

    const boyHairMat = makeMat('#241a2e', { roughness: 0.46, emissive: '#171020', emissiveIntensity: 0.12, sheen: 0.85, sheenColor: '#8d7db5', clearcoat: 0.25 });
    const girlHairMat = makeMat('#422733', { roughness: 0.44, emissive: '#26141e', emissiveIntensity: 0.13, sheen: 0.90, sheenColor: '#c88ba2', clearcoat: 0.28 });

    const boyCoatMat = makeMat('#182b56', { roughness: 0.74, emissive: '#101f42', emissiveIntensity: 0.19, sheenColor: '#6da0f5' });
    const boyLapelMat = makeMat('#132245', { roughness: 0.68, emissive: '#0c1836', emissiveIntensity: 0.18, sheenColor: '#8eb5ff' });
    const creamKnitMat = makeMat('#e3d7ce', { roughness: 0.80, emissive: '#75685e', emissiveIntensity: 0.10, sheenColor: '#fff5ec' });
    const boyScarfMat = makeMat('#9e2046', { roughness: 0.80, emissive: '#6e1432', emissiveIntensity: 0.22, sheenColor: '#f7a4c6' });
    const boyPantsMat = makeMat('#222638', { roughness: 0.72, emissive: '#141724', emissiveIntensity: 0.12 });
    const leatherMat = makeMat('#2c1d22', { roughness: 0.42, emissive: '#180f12', emissiveIntensity: 0.10, clearcoat: 0.35 });

    const girlCoatMat = makeMat('#c8b2ba', { roughness: 0.80, emissive: '#594850', emissiveIntensity: 0.06, sheenColor: '#f5cde0' });
    const girlCapeMat = makeMat('#baa0ac', { roughness: 0.78, emissive: '#54424c', emissiveIntensity: 0.07, sheenColor: '#f5c2dc' });
    const girlRoseMat = makeMat('#cf5e8c', { roughness: 0.72, emissive: '#7d2f50', emissiveIntensity: 0.14, sheenColor: '#ffbdd8' });
    const girlFurMat = makeMat('#d6c8ce', { roughness: 0.86, emissive: '#665a60', emissiveIntensity: 0.07, sheenColor: '#ffeef6' });
    const girlBootMat = makeMat('#6b2d47', { roughness: 0.56, emissive: '#42192b', emissiveIntensity: 0.15, sheenColor: '#e88eb2' });
    const goldMat = makeMat('#e5c47c', { roughness: 0.22, metalness: 0.86, emissive: '#8f6620', emissiveIntensity: 0.24, clearcoat: 0.7 });

    // =========================================================================
    // THE BOY (x = -0.29, stylish Korean comma-bangs + double-breasted wool coat)
    // =========================================================================
    this.boyGroup.position.set(-0.29, 0, 0);
    this.boyGroup.rotation.y = 0.09;

    // Trousers & fur-cuffed Chelsea boots
    [-0.075, 0.075].forEach((lx) => {
      const trouser = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.048, 0.26, 14), boyPantsMat);
      trouser.position.set(lx, 0.27, 0);
      this.boyGroup.add(trouser);

      const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.046, 0.14, 14), leatherMat);
      bootShaft.position.set(lx, 0.08, 0.005);
      this.boyGroup.add(bootShaft);

      const bootToe = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), leatherMat);
      bootToe.scale.set(0.95, 0.65, 1.45);
      bootToe.position.set(lx, 0.035, 0.036);
      this.boyGroup.add(bootToe);

      const bootCuff = new THREE.Mesh(new THREE.TorusGeometry(0.049, 0.014, 8, 16), creamKnitMat);
      bootCuff.rotation.x = Math.PI / 2;
      bootCuff.position.set(lx, 0.15, 0.005);
      this.boyGroup.add(bootCuff);
    });

    // Tailored Double-Breasted Naval Wool Overcoat
    const boyCoatProfile = [
      new THREE.Vector2(0.001, 0.30),
      new THREE.Vector2(0.225, 0.30),
      new THREE.Vector2(0.195, 0.48),
      new THREE.Vector2(0.155, 0.64),
      new THREE.Vector2(0.172, 0.80),
      new THREE.Vector2(0.162, 0.91),
      new THREE.Vector2(0.092, 0.96),
      new THREE.Vector2(0.001, 0.96),
    ];
    this.boyGroup.add(new THREE.Mesh(new THREE.LatheGeometry(boyCoatProfile, 28), boyCoatMat));

    // Cream turtleneck + solid porcelain neck connecting seamlessly to head!
    const turtleneck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.082, 0.09, 18), creamKnitMat);
    turtleneck.position.y = 0.975;
    const boyNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.12, 18), skinMat);
    boyNeck.position.y = 1.035;
    this.boyGroup.add(turtleneck, boyNeck);

    // Folded lapels + 6 gold double-breasted buttons + waist belt + burgundy knit scarf
    [-1, 1].forEach((side) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.21, 0.024), boyLapelMat);
      lapel.position.set(side * 0.062, 0.83, 0.148);
      lapel.rotation.z = side * 0.24;
      lapel.rotation.y = side * 0.28;
      this.boyGroup.add(lapel);

      [0.54, 0.66, 0.77].forEach((by) => {
        const btn = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 10), goldMat);
        btn.scale.set(1, 1, 0.55);
        btn.position.set(side * 0.052, by, 0.168 - (by - 0.54) * 0.04);
        this.boyGroup.add(btn);
      });
    });

    const boyBelt = new THREE.Mesh(new THREE.TorusGeometry(0.158, 0.018, 10, 28), leatherMat);
    boyBelt.rotation.x = Math.PI / 2;
    boyBelt.position.y = 0.63;
    const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.044, 0.020), goldMat);
    beltBuckle.position.set(0, 0.63, 0.168);
    this.boyGroup.add(boyBelt, beltBuckle);

    const scarfCollar = new THREE.Mesh(new THREE.TorusGeometry(0.114, 0.040, 14, 28), boyScarfMat);
    scarfCollar.rotation.x = Math.PI / 2;
    scarfCollar.position.y = 0.96;
    const scarfCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.075, 0.935, 0.125),
      new THREE.Vector3(0.095, 0.80, 0.168),
      new THREE.Vector3(0.115, 0.66, 0.162),
    ]);
    const scarfTail = new THREE.Mesh(new THREE.TubeGeometry(scarfCurve, 14, 0.032, 10, false), boyScarfMat);
    scarfTail.scale.set(1.25, 1.0, 0.52);
    this.boyGroup.add(scarfCollar, scarfTail);

    // Boy Head + Detailed Face
    const boyHeadY = 1.195;
    const boyHeadR = 0.168;
    const boyHead = new THREE.Mesh(createPorcelainHeadGeometry(boyHeadR), skinMat);
    boyHead.position.y = boyHeadY;
    this.boyGroup.add(boyHead);

    addPorcelainFaceDetails(this.boyGroup, boyHeadY, boyHeadR, false, {
      skin: skinMat,
      iris: boyIrisMat,
      lash: lashMat,
      catchlight: this.catchlightMat,
      blush: blushMat,
      lip: lipMat,
      brow: boyHairMat,
    });

    // ---- STYLED BOY HAIR: Sleek 6:4 Parted Korean Comma-Bangs (smooth natural crown, ZERO top bumps!) ----
    const boyHairBase = new THREE.Mesh(
      new THREE.SphereGeometry(boyHeadR * 1.075, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.62),
      boyHairMat
    );
    boyHairBase.scale.set(1.03, 1.04, 1.04);
    boyHairBase.position.set(0.0, boyHeadY + 0.018, -0.020);
    boyHairBase.rotation.x = -0.30;
    this.boyGroup.add(boyHairBase);

    // Sculpted voluminous back & nape hair layers
    const boyBackCap = new THREE.Mesh(new THREE.SphereGeometry(boyHeadR * 1.06, 22, 18), boyHairMat);
    boyBackCap.scale.set(1.04, 0.94, 0.88);
    boyBackCap.position.set(0, boyHeadY + 0.004, -0.052);
    this.boyGroup.add(boyBackCap);

    // Smooth curved tapered hair strands hugging the scalp cleanly into handsome 6:4 comma bangs!
    const boyHairStrands: Array<{ pts: [number, number, number][]; r0: number; rm: number; r1: number }> = [
      // Right-sweeping signature Korean "comma" bang layers (originating smoothly from scalp part x = -0.052)
      { pts: [[-0.052, 0.148, 0.068], [0.025, 0.132, 0.148], [0.070, 0.068, 0.174], [0.032, 0.025, 0.168]], r0: 0.030, rm: 0.038, r1: 0.007 },
      { pts: [[-0.042, 0.152, 0.058], [0.062, 0.136, 0.134], [0.124, 0.072, 0.144], [0.106, 0.018, 0.145]], r0: 0.032, rm: 0.040, r1: 0.008 },
      { pts: [[-0.028, 0.156, 0.028], [0.096, 0.140, 0.095], [0.164, 0.062, 0.088], [0.154, -0.026, 0.080]], r0: 0.032, rm: 0.040, r1: 0.008 },
      // Soft wispy center-left micro-bang accent
      { pts: [[-0.050, 0.146, 0.072], [-0.018, 0.118, 0.160], [-0.008, 0.052, 0.176]], r0: 0.024, rm: 0.028, r1: 0.006 },
      // Left curtain sweep curving softly over left brow & temple
      { pts: [[-0.058, 0.148, 0.062], [-0.118, 0.124, 0.130], [-0.142, 0.054, 0.140], [-0.112, 0.014, 0.146]], r0: 0.030, rm: 0.038, r1: 0.007 },
      { pts: [[-0.062, 0.154, 0.026], [-0.148, 0.126, 0.076], [-0.174, 0.042, 0.068], [-0.160, -0.038, 0.062]], r0: 0.032, rm: 0.039, r1: 0.008 },
      // Textured sideburns & nape wisps framing behind ears down toward collar
      { pts: [[-0.155, 0.035, 0.040], [-0.164, -0.045, 0.042], [-0.145, -0.105, 0.028]], r0: 0.024, rm: 0.024, r1: 0.006 },
      { pts: [[0.155, 0.035, 0.040], [0.164, -0.045, 0.042], [0.145, -0.105, 0.028]], r0: 0.024, rm: 0.024, r1: 0.006 },
      // Back neck layered strands
      { pts: [[-0.095, 0.04, -0.148], [-0.102, -0.08, -0.152], [-0.085, -0.165, -0.128]], r0: 0.034, rm: 0.036, r1: 0.009 },
      { pts: [[0.0, 0.05, -0.165], [0.0, -0.08, -0.168], [0.0, -0.172, -0.135]], r0: 0.038, rm: 0.040, r1: 0.010 },
      { pts: [[0.095, 0.04, -0.148], [0.102, -0.08, -0.152], [0.085, -0.165, -0.128]], r0: 0.034, rm: 0.036, r1: 0.009 },
    ];
    boyHairStrands.forEach(({ pts, r0, rm, r1 }) => {
      const vecs = pts.map(([x, y, z]) => new THREE.Vector3(x, boyHeadY + y, z));
      this.boyGroup.add(new THREE.Mesh(createTaperedHairStrand(vecs, r0, rm, r1, 0.62, 12, 9), boyHairMat));
    });

    // BOY OUTER LEFT ARM — hangs naturally straight DOWN (lifts up to lips to WHISTLE when summoning Santa!)
    this.boyOuterArm.position.set(-0.168, 0.885, 0.01);
    const bOuterSleeve = createLimbSegment(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.025, -0.32, 0.025),
      0.048,
      0.042,
      boyCoatMat
    );
    const bOuterCuff = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.012, 8, 16), boyLapelMat);
    bOuterCuff.rotation.x = Math.PI / 2;
    bOuterCuff.position.set(-0.025, -0.32, 0.025);
    const bOuterMitten = new THREE.Mesh(new THREE.SphereGeometry(0.044, 12, 12), boyScarfMat);
    bOuterMitten.scale.set(0.92, 1.12, 0.88);
    bOuterMitten.position.set(-0.028, -0.365, 0.032);
    this.boyOuterArm.add(bOuterSleeve, bOuterCuff, bOuterMitten);
    this.boyGroup.add(this.boyOuterArm);

    // BOY INNER RIGHT ARM — angles naturally DOWN & INWARD to clasp hands with the Girl!
    const boyShoulderIn = new THREE.Vector3(0.158, 0.885, 0.01);
    const boyClaspHand = new THREE.Vector3(0.275, 0.545, 0.088);
    const bInnerSleeve = createLimbSegment(boyShoulderIn, boyClaspHand, 0.047, 0.040, boyCoatMat);
    const bInnerCuff = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.011, 8, 16), boyLapelMat);
    bInnerCuff.rotation.x = Math.PI / 2;
    bInnerCuff.position.copy(boyClaspHand).add(new THREE.Vector3(-0.012, 0.028, -0.008));
    this.boyGroup.add(bInnerSleeve, bInnerCuff);

    // Sonic Whistle Ripple Waves floating gracefully from the Boy's lips when he whistles!
    this.whistleWaveMat = new THREE.ShaderMaterial({
      vertexShader: orbBloomVertexShader,
      fragmentShader: whistleWaveFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
      },
    });
    this.whistleWavePlane = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), this.whistleWaveMat);
    this.whistleWavePlane.position.set(0.22, boyHeadY + 0.18, 0.28);
    this.whistleWavePlane.renderOrder = 6;
    this.boyGroup.add(this.whistleWavePlane);

    // Crafted brass-and-glass mini Christmas lantern resting warmly at Boy's feet
    const lanternGroup = new THREE.Group();
    lanternGroup.position.set(-0.34, 0.0, 0.18);
    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.078, 0.035, 14), goldMat);
    lBase.position.y = 0.018;
    const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.072, 0.055, 14), goldMat);
    lCap.position.y = 0.165;
    const lHandle = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.007, 8, 16, Math.PI), goldMat);
    lHandle.position.y = 0.195;
    this.lanternGlowMat = new THREE.MeshBasicMaterial({ color: '#ffe3a3', transparent: true, opacity: 0 });
    const lCore = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.11, 14), this.lanternGlowMat);
    lCore.position.y = 0.088;
    lanternGroup.add(lBase, lCap, lHandle, lCore);
    this.boyGroup.add(lanternGroup);

    this.coupleGroup.add(this.boyGroup);

    // =========================================================================
    // THE GIRL (x = +0.29, complete sculpted neck + silky French waves + capelet)
    // =========================================================================
    this.girlGroup.position.set(0.29, 0, 0);
    this.girlGroup.rotation.y = -0.09;

    // Cream knit tights + rose-velvet ankle boots with fur cuffs
    [-0.068, 0.068].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.25, 14), creamKnitMat);
      leg.position.set(lx, 0.24, 0);
      this.girlGroup.add(leg);

      const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.040, 0.13, 14), girlBootMat);
      bootShaft.position.set(lx, 0.075, 0.004);
      this.girlGroup.add(bootShaft);

      const bootToe = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 12), girlBootMat);
      bootToe.scale.set(0.95, 0.65, 1.42);
      bootToe.position.set(lx, 0.032, 0.032);
      this.girlGroup.add(bootToe);

      const bootFur = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 8, 16), girlFurMat);
      bootFur.rotation.x = Math.PI / 2;
      bootFur.position.set(lx, 0.145, 0.004);
      this.girlGroup.add(bootFur);
    });

    // Princess-Cut Winter Cashmere Dress Coat
    const girlCoatProfile = [
      new THREE.Vector2(0.001, 0.26),
      new THREE.Vector2(0.275, 0.26),
      new THREE.Vector2(0.245, 0.40),
      new THREE.Vector2(0.185, 0.56),
      new THREE.Vector2(0.132, 0.68),
      new THREE.Vector2(0.148, 0.80),
      new THREE.Vector2(0.136, 0.89),
      new THREE.Vector2(0.078, 0.935),
      new THREE.Vector2(0.001, 0.935),
    ];
    this.girlGroup.add(new THREE.Mesh(new THREE.LatheGeometry(girlCoatProfile, 30), girlCoatMat));

    // COMPLETE SCULPTED PORCELAIN NECK + COZY RIBBED CREAM TURTLENECK SWEATER UNDER COAT!
    const girlTurtleneckProfile = [
      new THREE.Vector2(0.068, 0.915),
      new THREE.Vector2(0.062, 0.955),
      new THREE.Vector2(0.056, 0.992),
      new THREE.Vector2(0.052, 1.005),
      new THREE.Vector2(0.042, 1.005),
    ];
    const girlTurtleneck = new THREE.Mesh(new THREE.LatheGeometry(girlTurtleneckProfile, 22), creamKnitMat);
    const girlTurtleneckFold = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.013, 10, 22), creamKnitMat);
    girlTurtleneckFold.rotation.x = Math.PI / 2;
    girlTurtleneckFold.position.y = 0.998;
    // Delicate tiny gold pearl pendant resting gracefully on the cozy cream turtleneck!
    const pearlChain = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.004, 8, 22), goldMat);
    pearlChain.rotation.x = Math.PI / 2 + 0.18;
    pearlChain.position.set(0, 0.968, 0.006);
    const pearlDrop = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 10), goldMat);
    pearlDrop.position.set(0, 0.956, 0.068);
    const girlNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.044, 0.11, 20), skinMat);
    girlNeck.position.y = 1.032;
    this.girlGroup.add(girlTurtleneck, girlTurtleneckFold, pearlChain, pearlDrop, girlNeck);

    // Layered Scalloped Winter Shoulder Capelet + Plush Fur Collar & Hem Trim
    const capeletProfile = [
      new THREE.Vector2(0.078, 0.925),
      new THREE.Vector2(0.175, 0.84),
      new THREE.Vector2(0.215, 0.72),
    ];
    this.girlGroup.add(new THREE.Mesh(new THREE.LatheGeometry(capeletProfile, 28), girlCapeMat));
    const capeTrim = new THREE.Mesh(new THREE.TorusGeometry(0.212, 0.020, 10, 28), girlFurMat);
    capeTrim.rotation.x = Math.PI / 2;
    capeTrim.position.y = 0.72;
    this.girlGroup.add(capeTrim);

    const girlCollar = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.032, 12, 24), girlFurMat);
    girlCollar.rotation.x = Math.PI / 2;
    girlCollar.position.y = 0.932;
    this.girlGroup.add(girlCollar);

    const girlHemFur = new THREE.Mesh(new THREE.TorusGeometry(0.272, 0.028, 12, 32), girlFurMat);
    girlHemFur.rotation.x = Math.PI / 2;
    girlHemFur.position.y = 0.265;
    this.girlGroup.add(girlHemFur);

    // Rose-satin waist sash + sculpted 2-loop miniature bow
    const sashRing = new THREE.Mesh(new THREE.TorusGeometry(0.136, 0.022, 10, 28), girlRoseMat);
    sashRing.rotation.x = Math.PI / 2;
    sashRing.position.y = 0.675;
    this.girlGroup.add(sashRing);

    const bowPivot = new THREE.Group();
    bowPivot.position.set(0.04, 0.675, 0.142);
    [-1, 1].forEach((side) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.011, 8, 16), girlRoseMat);
      loop.scale.set(1.25, 0.75, 0.7);
      loop.position.set(side * 0.028, 0.004, 0.006);
      loop.rotation.z = side * 0.22;
      bowPivot.add(loop);

      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.105, 0.008), girlRoseMat);
      tail.position.set(side * 0.024, -0.055, 0.005);
      tail.rotation.z = -side * 0.22;
      bowPivot.add(tail);
    });
    bowPivot.add(new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), goldMat));
    this.girlGroup.add(bowPivot);

    // Girl Head + Detailed Face (sits gracefully atop her sculpted porcelain neck!)
    const girlHeadY = 1.155;
    const girlHeadR = 0.162;
    const girlHead = new THREE.Mesh(createPorcelainHeadGeometry(girlHeadR), skinMat);
    girlHead.position.y = girlHeadY;
    this.girlGroup.add(girlHead);

    addPorcelainFaceDetails(this.girlGroup, girlHeadY, girlHeadR, true, {
      skin: skinMat,
      iris: girlIrisMat,
      lash: lashMat,
      catchlight: this.catchlightMat,
      blush: blushMat,
      lip: lipMat,
      brow: girlHairMat,
    });

    // ---- REFINED GIRL HAIR: Silky Airy French Curtain Bangs + Layered Romantic S-Wave Curls! ----
    const girlCrown = new THREE.Mesh(
      new THREE.SphereGeometry(girlHeadR * 1.06, 26, 20, 0, Math.PI * 2, 0, Math.PI * 0.62),
      girlHairMat
    );
    girlCrown.position.set(0, girlHeadY + 0.022, -0.018);
    girlCrown.rotation.x = -0.26;
    this.girlGroup.add(girlCrown);

    // Silky lush French bangs (6 fuller smooth tapered strands curving softly above her eyebrows!)
    const girlBangStrands: Array<{ pts: [number, number, number][]; r0: number; rm: number; r1: number }> = [
      { pts: [[-0.015, 0.152, 0.058], [-0.090, 0.126, 0.136], [-0.126, 0.056, 0.146], [-0.132, 0.004, 0.134]], r0: 0.028, rm: 0.034, r1: 0.007 },
      { pts: [[-0.012, 0.154, 0.064], [-0.058, 0.122, 0.154], [-0.074, 0.046, 0.165]], r0: 0.025, rm: 0.031, r1: 0.006 },
      { pts: [[-0.004, 0.156, 0.068], [-0.018, 0.120, 0.162], [-0.022, 0.044, 0.172]], r0: 0.024, rm: 0.030, r1: 0.006 },
      { pts: [[0.008, 0.156, 0.068], [0.024, 0.120, 0.162], [0.026, 0.045, 0.172]], r0: 0.024, rm: 0.030, r1: 0.006 },
      { pts: [[0.015, 0.154, 0.062], [0.064, 0.122, 0.152], [0.080, 0.048, 0.162]], r0: 0.025, rm: 0.031, r1: 0.006 },
      { pts: [[0.018, 0.152, 0.054], [0.096, 0.126, 0.134], [0.128, 0.056, 0.144], [0.134, 0.004, 0.132]], r0: 0.028, rm: 0.034, r1: 0.007 },
    ];
    girlBangStrands.forEach(({ pts, r0, rm, r1 }) => {
      const vecs = pts.map(([x, y, z]) => new THREE.Vector3(x, girlHeadY + y, z));
      this.girlGroup.add(new THREE.Mesh(createTaperedHairStrand(vecs, r0, rm, r1, 0.52, 12, 9), girlHairMat));
    });

    // Twin soft S-wave cheek-framing side locks curving gently past her jawline & collarbone!
    [-1, 1].forEach((side) => {
      const sideOuter = [
        new THREE.Vector3(side * 0.135, girlHeadY + 0.075, 0.042),
        new THREE.Vector3(side * 0.172, girlHeadY - 0.055, 0.062),
        new THREE.Vector3(side * 0.162, girlHeadY - 0.195, 0.078),
        new THREE.Vector3(side * 0.138, girlHeadY - 0.305, 0.092),
      ];
      this.girlGroup.add(new THREE.Mesh(createTaperedHairStrand(sideOuter, 0.032, 0.036, 0.008, 0.58, 14, 10), girlHairMat));

      const sideInner = [
        new THREE.Vector3(side * 0.148, girlHeadY + 0.045, -0.015),
        new THREE.Vector3(side * 0.188, girlHeadY - 0.105, -0.010),
        new THREE.Vector3(side * 0.196, girlHeadY - 0.255, 0.022),
        new THREE.Vector3(side * 0.165, girlHeadY - 0.385, 0.045),
      ];
      this.girlGroup.add(new THREE.Mesh(createTaperedHairStrand(sideInner, 0.034, 0.040, 0.010, 0.60, 14, 10), girlHairMat));
    });

    // Lush double-tier cascading glossy wavy back curls draping naturally past her capelet!
    [-0.135, -0.090, -0.045, 0.0, 0.045, 0.090, 0.135].forEach((hx, idx) => {
      const waveOut = (idx % 2 === 0 ? 1 : -1) * 0.020;
      const backWave = [
        new THREE.Vector3(hx * 0.92, girlHeadY + 0.065, -0.098),
        new THREE.Vector3(hx * 1.12, girlHeadY - 0.095, -0.158 + waveOut * 0.5),
        new THREE.Vector3(hx * 1.24, girlHeadY - 0.255, -0.148 - waveOut),
        new THREE.Vector3(hx * 1.32, girlHeadY - 0.405, -0.182 + waveOut),
        new THREE.Vector3(hx * 1.22, girlHeadY - 0.505, -0.165),
      ];
      this.girlGroup.add(new THREE.Mesh(createTaperedHairStrand(backWave, 0.038, 0.048, 0.011, 0.62, 16, 10), girlHairMat));
    });

    // Parisian Tilted Rose-Velvet Beret + Gold 4-Point Star Brooch + Ivory Pom-Pom!
    const beretGroup = new THREE.Group();
    beretGroup.position.set(0.030, girlHeadY + 0.142, -0.016);
    beretGroup.rotation.z = -0.22;
    beretGroup.rotation.x = -0.10;
    const beretBand = new THREE.Mesh(new THREE.TorusGeometry(0.140, 0.021, 10, 26), girlRoseMat);
    beretBand.rotation.x = Math.PI / 2;
    beretBand.position.y = -0.015;
    const beretCrown = new THREE.Mesh(new THREE.SphereGeometry(0.178, 24, 16), girlRoseMat);
    beretCrown.scale.set(1.08, 0.46, 1.08);
    beretCrown.position.y = 0.022;
    const beretPom = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), girlFurMat);
    beretPom.position.set(0.0, 0.110, 0.0);
    const starBrooch = new THREE.Mesh(new THREE.OctahedronGeometry(0.025, 0), goldMat);
    starBrooch.scale.set(1.0, 1.0, 0.45);
    starBrooch.position.set(0.115, 0.015, 0.125);
    beretGroup.add(beretBand, beretCrown, beretPom, starBrooch);
    this.girlGroup.add(beretGroup);

    // GIRL INNER LEFT ARM — angles naturally DOWN & INWARD to clasp hands with the Boy!
    const girlShoulderIn = new THREE.Vector3(-0.142, 0.84, 0.01);
    const girlClaspHand = new THREE.Vector3(-0.275, 0.545, 0.088);
    const gInnerSleeve = createLimbSegment(girlShoulderIn, girlClaspHand, 0.042, 0.036, girlCoatMat);
    const gInnerFurCuff = new THREE.Mesh(new THREE.TorusGeometry(0.039, 0.013, 8, 16), girlFurMat);
    gInnerFurCuff.rotation.x = Math.PI / 2;
    gInnerFurCuff.position.copy(girlClaspHand).add(new THREE.Vector3(0.012, 0.026, -0.008));
    this.girlGroup.add(gInnerSleeve, gInnerFurCuff);

    // GIRL OUTER RIGHT ARM — hangs naturally straight DOWN (lifts gently forward when Santa hands her the orb!)
    this.girlOuterArm.position.set(0.148, 0.84, 0.01);
    const gOuterSleeve = createLimbSegment(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.030, -0.29, 0.025),
      0.042,
      0.036,
      girlCoatMat
    );
    const gOuterCuff = new THREE.Mesh(new THREE.TorusGeometry(0.039, 0.014, 8, 16), girlFurMat);
    gOuterCuff.rotation.x = Math.PI / 2;
    gOuterCuff.position.set(0.030, -0.29, 0.025);
    const gOuterMitten = new THREE.Mesh(new THREE.SphereGeometry(0.040, 12, 12), girlRoseMat);
    gOuterMitten.scale.set(0.92, 1.10, 0.88);
    gOuterMitten.position.set(0.034, -0.33, 0.030);
    this.girlOuterArm.add(gOuterSleeve, gOuterCuff, gOuterMitten);
    this.girlGroup.add(this.girlOuterArm);

    this.coupleGroup.add(this.girlGroup);

    // ---- WARM INTERLOCKED HOLDING-HANDS MITTENS AT EXACT MIDPOINT (0, 0.535, 0.092) ----
    const claspGroup = new THREE.Group();
    claspGroup.position.set(0, 0.535, 0.092);
    const boyHandMitten = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 12), boyScarfMat);
    boyHandMitten.scale.set(1.12, 0.92, 0.92);
    boyHandMitten.position.set(-0.022, 0.0, 0.005);
    const girlHandMitten = new THREE.Mesh(new THREE.SphereGeometry(0.041, 14, 12), girlRoseMat);
    girlHandMitten.scale.set(1.10, 0.90, 0.92);
    girlHandMitten.position.set(0.022, -0.004, 0.012);
    claspGroup.add(boyHandMitten, girlHandMitten);
    this.coupleGroup.add(claspGroup);

    // Delicate warm rose-gold sparkle above their clasped hands
    this.handHeartMat = new THREE.ShaderMaterial({
      vertexShader: orbBloomVertexShader,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.002) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          float core = exp(-r * r * 18.0) * 0.52;
          float rayH = exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 3.5) * 0.35;
          float rayV = exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 3.5) * 0.35;
          float pulse = 0.72 + 0.28 * sin(uTime * 2.6);
          vec3 col = mix(vec3(1.0, 0.72, 0.86), vec3(1.0, 0.92, 0.72), core);
          float lum = (core + rayH + rayV) * pulse;
          gl_FragColor = vec4(col * lum, clamp(lum * uOpacity, 0.0, 0.65));
        }
      `,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uOpacity: { value: 0 }, uTime: { value: 0 } },
    });
    this.handHeartPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), this.handHeartMat);
    this.handHeartPlane.position.set(0, 0.62, 0.14);
    this.handHeartPlane.renderOrder = 4;
    this.coupleGroup.add(this.handHeartPlane);

    // Balanced gentle front fill light & subtle snow-clearing ground halo
    this.coupleSpotLight = new THREE.PointLight('#ffdca8', 0, 6.2, 1.6);
    this.coupleSpotLight.position.set(0.0, 2.35, 2.25);
    this.coupleGroup.add(this.coupleSpotLight);

    this.clearingGlowMat = new THREE.ShaderMaterial({
      vertexShader: orbBloomVertexShader,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.002) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          float pool = exp(-r * r * 4.5) * 0.24;
          float dr = (r - 0.72) * 26.0;
          float rim = exp(-(dr * dr)) * 0.20 * (0.85 + 0.15 * sin(uTime * 2.0));
          vec3 col = mix(vec3(1.0, 0.88, 0.68), vec3(0.56, 0.92, 0.94), smoothstep(0.3, 0.9, r));
          gl_FragColor = vec4(col * (pool + rim), clamp((pool + rim) * uOpacity, 0.0, 0.48));
        }
      `,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uOpacity: { value: 0 }, uTime: { value: 0 } },
    });
    const clearingHalo = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), this.clearingGlowMat);
    clearingHalo.rotation.x = -Math.PI / 2;
    clearingHalo.position.set(0.0, 0.03, 0.02);
    clearingHalo.renderOrder = 1;
    this.coupleGroup.add(clearingHalo);

    // =========================================================================
    // 2. WHISTLE-SUMMONED PARTICLE-SCULPTED MINI SANTA & GOLDEN-ANTLERED REINDEER
    // =========================================================================
    this.particleCourier = new ParticleCourierMesh(pixelRatio);
    this.courierGroup.add(this.particleCourier.points);
    this.courierGroup.position.copy(this.summonCourierPos);
    this.courierGroup.scale.setScalar(1.22);
    this.courierGroup.visible = false;
    this.group.add(this.courierGroup);

    // ---- EXQUISITE MINIATURE FABERGÉ JEWEL CRYSTAL BAUBLE (matches tree's luxury orbs — ZERO plastic!) ----
    this.carriedOrbGroup.visible = false;
    const orbR = 0.142;
    const carriedGlass = new THREE.Mesh(
      new THREE.SphereGeometry(orbR, 36, 32),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d8f0ff'),
        emissive: new THREE.Color('#283c68'),
        emissiveIntensity: 0.14,
        roughness: 0.02,
        metalness: 0.04,
        ior: 1.54,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        iridescence: 1.0,
        iridescenceIOR: 1.42,
        envMap,
        envMapIntensity: 1.8,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      })
    );
    carriedGlass.renderOrder = 4;
    this.carriedOrbGroup.add(carriedGlass);

    // Delicate prismatic Fresnel crystal glass rim (clamped below bloom threshold!)
    this.carriedOrbRimMat = new THREE.ShaderMaterial({
      vertexShader: carriedRimVertexShader,
      fragmentShader: carriedRimFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
    });
    const carriedRim = new THREE.Mesh(new THREE.SphereGeometry(orbR + 0.003, 32, 28), this.carriedOrbRimMat);
    carriedRim.renderOrder = 5;
    this.carriedOrbGroup.add(carriedRim);

    // Faceted rotating miniature crystal star core sealed INSIDE the glass bauble!
    const coreGemGeo = new THREE.OctahedronGeometry(0.046, 0);
    coreGemGeo.scale(0.82, 1.38, 0.82);
    const coreGemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#c8f6ff'),
      emissive: new THREE.Color('#80d4f8'),
      emissiveIntensity: 0.44,
      roughness: 0.06,
      metalness: 0.22,
      clearcoat: 1.0,
      iridescence: 1.0,
      envMap,
      envMapIntensity: 1.9,
    });
    this.carriedOrbCoreGem = new THREE.Mesh(coreGemGeo, coreGemMat);
    this.carriedOrbGroup.add(this.carriedOrbCoreGem);

    // Swirling 40-star miniature galaxy dust sealed INSIDE the bauble!
    const gCount = 40;
    const gPos = new Float32Array(gCount * 3);
    const gCol = new Float32Array(gCount * 3);
    const cG1 = new THREE.Color('#67e8f9');
    const cG2 = new THREE.Color('#f472b6');
    const cG3 = new THREE.Color('#fde68a');
    const tmpGC = new THREE.Color();
    for (let i = 0; i < gCount; i++) {
      const rr = 0.032 + Math.random() * 0.078;
      const aa = Math.random() * Math.PI * 2;
      const yy = (Math.random() - 0.5) * 0.14;
      gPos[i * 3] = Math.cos(aa) * rr;
      gPos[i * 3 + 1] = yy;
      gPos[i * 3 + 2] = Math.sin(aa) * rr;
      tmpGC.copy(i % 3 === 0 ? cG1 : i % 3 === 1 ? cG2 : cG3);
      gCol[i * 3] = tmpGC.r;
      gCol[i * 3 + 1] = tmpGC.g;
      gCol[i * 3 + 2] = tmpGC.b;
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
    gGeo.setAttribute('color', new THREE.BufferAttribute(gCol, 3));
    this.carriedOrbGalaxy = new THREE.Points(
      gGeo,
      new THREE.PointsMaterial({
        size: 0.020,
        vertexColors: true,
        transparent: true,
        opacity: 0.90,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.carriedOrbGroup.add(this.carriedOrbGalaxy);

    // Haute-Joaillerie Brushed-Gold Filigree Rings, Lotus Crown Cap & Bottom Crystal Teardrop Finial!
    const baubleGoldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f2d69b'),
      metalness: 0.94,
      roughness: 0.16,
      envMap,
      envMapIntensity: 2.0,
      emissive: new THREE.Color('#704e18'),
      emissiveIntensity: 0.30,
    });
    const bEq = new THREE.Mesh(new THREE.TorusGeometry(orbR + 0.006, 0.0036, 8, 42), baubleGoldMat);
    bEq.rotation.x = Math.PI / 2;
    const bArch1 = new THREE.Mesh(new THREE.TorusGeometry(orbR + 0.007, 0.0032, 8, 42), baubleGoldMat);
    bArch1.rotation.y = Math.PI * 0.25;
    bArch1.rotation.x = 0.18;
    const bArch2 = new THREE.Mesh(new THREE.TorusGeometry(orbR + 0.007, 0.0032, 8, 42), baubleGoldMat);
    bArch2.rotation.y = -Math.PI * 0.25;
    bArch2.rotation.x = -0.18;

    const bCollar = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.008, 10, 24), baubleGoldMat);
    bCollar.rotation.x = Math.PI / 2;
    bCollar.position.y = orbR - 0.006;
    const bCap = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.046, 0.042, 14), baubleGoldMat);
    bCap.position.y = orbR + 0.014;
    const bEyelet = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.0045, 8, 18), baubleGoldMat);
    bEyelet.position.y = orbR + 0.044;

    const bBotCup = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.030, 10), baubleGoldMat);
    bBotCup.rotation.x = Math.PI;
    bBotCup.position.y = -(orbR + 0.008);
    const bTeardrop = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 0), coreGemMat);
    bTeardrop.scale.set(0.75, 1.55, 0.75);
    bTeardrop.position.y = -(orbR + 0.046);
    this.carriedOrbGroup.add(bEq, bArch1, bArch2, bCollar, bCap, bEyelet, bBotCup, bTeardrop);

    // Subtle bloom flare plane (remains 0 during carry & handover -> ONLY blooms on final Polaroid unfold!)
    this.carriedOrbBloomMat = new THREE.ShaderMaterial({
      vertexShader: orbBloomVertexShader,
      fragmentShader: orbBloomFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uOpacity: { value: 0 }, uTime: { value: 0 } },
    });
    this.carriedOrbPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), this.carriedOrbBloomMat);
    this.carriedOrbPlane.renderOrder = 6;
    this.carriedOrbGroup.add(this.carriedOrbPlane);
    this.group.add(this.carriedOrbGroup);

    // ---- GOLDEN-CYAN RIBBON-RUN SPARKLE TRAIL ----
    this.trailPositions = new Float32Array(this.trailLen * 3);
    const trailFracs = new Float32Array(this.trailLen);
    const trailSizes = new Float32Array(this.trailLen);
    for (let i = 0; i < this.trailLen; i++) {
      const f = i / (this.trailLen - 1);
      trailFracs[i] = f;
      trailSizes[i] = 0.55 + f * f * 2.2;
      this.trailHistory.push(this.summonCourierPos.clone());
    }
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(this.trailPositions, 3));
    trailGeo.setAttribute('aFrac', new THREE.BufferAttribute(trailFracs, 1));
    trailGeo.setAttribute('aSize', new THREE.BufferAttribute(trailSizes, 1));

    this.trailMat = new THREE.ShaderMaterial({
      vertexShader: trailVertexShader,
      fragmentShader: trailFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: pixelRatio },
        uOpacity: { value: 0 },
        uSliding: { value: 0 },
      },
    });
    this.trailPoints = new THREE.Points(trailGeo, this.trailMat);
    this.trailPoints.frustumCulled = false;
    this.trailPoints.renderOrder = 4;
    this.trailPoints.visible = false;
    this.group.add(this.trailPoints);
  }

  public setPixelRatio(pr: number): void {
    this.trailMat.uniforms.uPixelRatio.value = pr;
    this.particleCourier.setPixelRatio(pr);
  }

  /** Computes Mini Santa's live world-space right hand position so the crystal orb sits right in his hand! */
  private getSantaHandWorldPos(out: THREE.Vector3): THREE.Vector3 {
    out.copy(this.santaLocalHandOffset);
    this.courierGroup.localToWorld(out);
    return out;
  }

  /**
   * Called the FIRST time the user returns from Heart -> Tree!
   * Materializes ONLY the refined hand-holding Boy & Girl figurines on the snowy clearing.
   */
  public unlockCouple(): void {
    if (this.isCoupleUnlocked) return;
    this.isCoupleUnlocked = true;

    const proxy = { v: 0 };
    gsap.to(proxy, {
      v: 1,
      duration: 1.5,
      ease: 'back.out(1.22)',
      onUpdate: () => {
        this.coupleReveal = proxy.v;
      },
    });
  }

  /**
   * Full Pixar-Short Crystal Orb Choreography:
   * - Beat 0 (0.00s -> 0.78s): Boy raises hand & WHISTLES (sonic ripple rings + whistle sound!) ->
   *                            Particle Santa & Golden-Antlered Reindeer materialize from golden stardust!
   * - Beat 1 (0.78s -> 2.38s): Dedicated smooth per-orb ribbon trajectory UP at calm, readable galloping pace!
   * - Beat 2 (2.38s -> 2.86s): Reindeer pauses beside orb -> Santa reaches out & plucks the crystal orb into his hand!
   * - Beat 3 (2.86s -> 4.30s): Dedicated graceful ribbon trajectory BACK DOWN to the clearing!
   * - Beat 4 (4.30s -> 4.98s): Santa reaches out & hands the glowing crystal orb directly into the Girl's raised hand!
   * - Beat 5 (4.98s -> 5.66s): Santa & Reindeer TOGETHER leap gently & dissolve cleanly into rising starlight ->
   *                            THEN the crystal orb blooms open into the gilded Polaroid modal!
   */
  public dispatchFetchOrb(
    _memoryId: number,
    getOrbWorldPos: () => THREE.Vector3,
    getTreeRotationY: () => number,
    callbacks: {
      onBoyWhistle: () => void;
      onPlucked: () => void;
      onDelivered: () => void;
      onOpenReady: () => void;
    }
  ): void {
    if (this.isFetching) return;
    this.isFetching = true;

    // Reset courier hidden until Boy whistles!
    this.courierGroup.position.copy(this.summonCourierPos);
    this.courierGroup.lookAt(0, this.summonCourierPos.y, 0);
    this.courierGroup.visible = false;
    this.courierReveal = 0;
    this.courierDissolve = 0;
    this.particleCourier.setReveal(0);
    this.particleCourier.setDissolve(0);
    this.courierPoseVal = 0;
    this.santaHandReachVal = 0;
    this.trailPoints.visible = false;

    for (let i = 0; i < this.trailLen; i++) {
      this.trailHistory[i].copy(this.summonCourierPos);
    }

    // ---- LOCK ONTO THE EXACT VISIBLE GOLDEN SPIRAL RIBBON STRAND + HEIGHT-PROPORTIONAL TIMING! ----
    const initialOrbPos = getOrbWorldPos();
    const initRotY = getTreeRotationY();
    const targetT = THREE.MathUtils.clamp((initialOrbPos.y - 0.62) / 8.5, 0.10, 0.90);

    // Choose whichever of the 2 visible golden garland strands (0 or PI) passes closest to this orb!
    const pStrand0 = sampleExactGoldenRibbon(targetT, 0, initRotY, new THREE.Vector3());
    const pStrand1 = sampleExactGoldenRibbon(targetT, Math.PI, initRotY, new THREE.Vector3());
    const strandOffset = pStrand0.distanceToSquared(initialOrbPos) <= pStrand1.distanceToSquared(initialOrbPos) ? 0 : Math.PI;

    // Height-proportional durations: higher orbs take proportionally longer at a calm, majestic speed!
    const tWhistleEnd = 1.18;
    const runUpDur = 1.65 + targetT * 2.85;   // low orb ~1.95s, mid orb ~3.05s, highest orb ~4.20s!
    const tPluckStart = tWhistleEnd + runUpDur;
    const pluckDur = 0.50;
    const tDownStart = tPluckStart + pluckDur;
    const runDownDur = 1.50 + targetT * 2.35; // smooth height-proportional return down the exact golden ribbon!
    const tDeliverStart = tDownStart + runDownDur;
    const deliverDur = 0.80;
    const tDissolveStart = tDeliverStart + deliverDur;
    const dissolveDur = 1.15; // Poetic unhurried bottom-to-top aurora firefly ascension!
    const tBloomStart = tDissolveStart + 0.84;
    const bloomDur = 0.38;
    const tOpenReady = tBloomStart + bloomDur;

    // Strictly level snow-ground landing spot right in front of the Girl (100% clear of widened gift clusters!)
    const deliverGroundPos = new THREE.Vector3(1.16, 0.04, 3.42);

    const tl = gsap.timeline();
    const revProxy = { v: 0 };
    const disProxy = { v: 0 };
    const whistleProxy = { p: 0 };

    // ---- BEAT 0 (0.00s -> 1.18s): CALM BOY WHISTLE + STARDUST SUMMON OF SANTA & REINDEER! ----
    tl.call(() => {
      this.courierPose = 'whistle';
      this.whistleWaveMat.uniforms.uOpacity.value = 0.92;
      this.whistleWaveMat.uniforms.uProgress.value = 0;
      callbacks.onBoyWhistle();
    }, undefined, 0);

    tl.to(
      whistleProxy,
      {
        p: 1,
        duration: 0.96,
        ease: 'power1.out',
        onUpdate: () => {
          this.whistleWaveMat.uniforms.uProgress.value = whistleProxy.p;
        },
        onComplete: () => {
          this.whistleWaveMat.uniforms.uOpacity.value = 0;
        },
      },
      0.08
    );

    tl.call(() => {
      this.courierPose = 'summon';
      this.courierGroup.visible = true;
      this.trailPoints.visible = true;
      this.trailMat.uniforms.uSliding.value = 0;
    }, undefined, 0.50);

    tl.to(
      revProxy,
      {
        v: 1,
        duration: 0.64,
        ease: 'power2.out',
        onUpdate: () => {
          this.courierReveal = revProxy.v;
        },
      },
      0.50
    );

    // ---- BEAT 1: GALLOP STEADILY UP THE EXACT VISIBLE GOLDEN SPIRAL RIBBON (HIGHER = LONGER!) ----
    const runProxy = { p: 0 };
    tl.call(() => {
      this.courierPose = 'run_up';
    }, undefined, tWhistleEnd);

    tl.to(this.trailMat.uniforms.uOpacity, { value: 0.85, duration: 0.32 }, tWhistleEnd);
    tl.to(
      runProxy,
      {
        p: 1,
        duration: runUpDur,
        ease: 'none', // constant calm ribbon-running velocity from bottom to top!
        onUpdate: () => {
          const rotY = getTreeRotationY();
          if (runProxy.p < 0.09) {
            // Smooth hop from clearing onto the bottom of the exact visible golden ribbon strand
            const hop = runProxy.p / 0.09;
            sampleExactGoldenRibbon(0.02, strandOffset, rotY, this.tmpVecA);
            this.courierGroup.position.lerpVectors(this.summonCourierPos, this.tmpVecA, hop);
            this.courierGroup.position.y += Math.sin(hop * Math.PI) * 0.45;
            this.courierGroup.lookAt(this.tmpVecA.x, this.courierGroup.position.y, this.tmpVecA.z);
          } else if (runProxy.p < 0.91) {
            // Strictly follow the ACTUAL visible golden spiral garland ribbon on the tree!
            const frac = (runProxy.p - 0.09) / 0.82;
            const tCur = THREE.MathUtils.lerp(0.02, targetT, frac);
            const tAhead = Math.min(0.98, tCur + 0.018);
            sampleExactGoldenRibbon(tCur, strandOffset, rotY, this.tmpVecA);
            sampleExactGoldenRibbon(tAhead, strandOffset, rotY, this.tmpVecB);
            this.courierGroup.position.copy(this.tmpVecA);
            // Keep reindeer gracefully upright with only gentle natural slope pitch
            const clampedDy = THREE.MathUtils.clamp(this.tmpVecB.y - this.tmpVecA.y, -0.14, 0.14);
            this.courierGroup.lookAt(this.tmpVecB.x, this.tmpVecA.y + clampedDy, this.tmpVecB.z);
          } else {
            // Smooth final stride from the golden ribbon right beside the target crystal orb!
            const b = (runProxy.p - 0.91) / 0.09;
            const liveOrb = getOrbWorldPos();
            sampleExactGoldenRibbon(targetT, strandOffset, rotY, this.tmpVecA);
            this.tmpVecC.copy(liveOrb);
            this.tmpVecC.y -= 0.78;
            this.courierGroup.position.lerpVectors(this.tmpVecA, this.tmpVecC, b);
            this.courierGroup.lookAt(liveOrb.x, this.courierGroup.position.y, liveOrb.z);
          }
        },
      },
      tWhistleEnd
    );

    // ---- BEAT 2: MINI SANTA REACHES OUT & PLUCKS THE MINIATURE JEWEL CRYSTAL ORB! ----
    tl.call(
      () => {
        this.courierPose = 'pluck';
        const liveOrb = getOrbWorldPos();
        this.carriedOrbGroup.position.copy(liveOrb);
        this.carriedOrbGroup.scale.setScalar(1.0);
        this.carriedOrbGroup.visible = true;
        this.carriedOrbBloomMat.uniforms.uOpacity.value = 0.32;
        callbacks.onPlucked();
      },
      undefined,
      tPluckStart + 0.08
    );
    const pluckProxy = { k: 0 };
    tl.to(
      pluckProxy,
      {
        k: 1,
        duration: 0.36,
        ease: 'power2.out',
        onUpdate: () => {
          this.getSantaHandWorldPos(this.tmpHandWorld);
          this.carriedOrbGroup.position.lerp(this.tmpHandWorld, pluckProxy.k);
        },
      },
      tPluckStart + 0.10
    );
    // Extinguish flare quickly so the carried miniature crystal bauble shows its crisp glass/galaxy/gold craftsmanship!
    tl.to(this.carriedOrbBloomMat.uniforms.uOpacity, { value: 0.0, duration: 0.24 }, tPluckStart + 0.18);

    // ---- BEAT 3: GRACEFUL RUN/GLIDE BACK DOWN THE EXACT VISIBLE GOLDEN RIBBON & LAND SQUARELY ON ALL 4 HOOVES! ----
    const slideProxy = { p: 0 };
    tl.call(() => {
      this.courierPose = 'slide_down';
      this.trailMat.uniforms.uSliding.value = 1;
    }, undefined, tDownStart);

    tl.to(
      slideProxy,
      {
        p: 1,
        duration: runDownDur,
        ease: 'none',
        onUpdate: () => {
          const rotY = getTreeRotationY();
          if (slideProxy.p < 0.84) {
            const frac = slideProxy.p / 0.84;
            const tCur = THREE.MathUtils.lerp(targetT, 0.02, frac);
            const tAhead = Math.max(0.0, tCur - 0.018);
            sampleExactGoldenRibbon(tCur, strandOffset, rotY, this.tmpVecA);
            sampleExactGoldenRibbon(tAhead, strandOffset, rotY, this.tmpVecB);
            this.courierGroup.position.copy(this.tmpVecA);
            const clampedDy = THREE.MathUtils.clamp(this.tmpVecB.y - this.tmpVecA.y, -0.14, 0.14);
            this.courierGroup.lookAt(this.tmpVecB.x, this.tmpVecA.y + clampedDy, this.tmpVecB.z);
          } else {
            // Land smoothly onto exact snow ground level (y = 0.04) with ZERO pitch -> all 4 hooves planted upright!
            const swoop = (slideProxy.p - 0.84) / 0.16;
            const easeSwoop = 1 - Math.pow(1 - swoop, 2);
            sampleExactGoldenRibbon(0.02, strandOffset, rotY, this.tmpVecA);
            this.courierGroup.position.lerpVectors(this.tmpVecA, deliverGroundPos, easeSwoop);
            this.courierGroup.position.y += Math.sin(swoop * Math.PI) * 0.22 * (1 - swoop);
            // Strictly level lookAt Y = current Y -> reindeer stands 100% upright on all 4 hooves!
            this.courierGroup.lookAt(this.girlReceiveWorldPos.x, this.courierGroup.position.y, this.girlReceiveWorldPos.z);
            if (swoop > 0.65) {
              this.courierPose = 'deliver';
            }
          }
          this.getSantaHandWorldPos(this.carriedOrbGroup.position);
        },
      },
      tDownStart
    );

    // ---- BEAT 4: STANDING SQUARELY ON ALL 4 HOOVES, SANTA HANDS DELICATE JEWEL ORB TO THE GIRL! ----
    tl.call(
      () => {
        this.courierPose = 'deliver';
        // Lock strictly level on snow ground on all 4 hooves facing the Girl!
        this.courierGroup.position.copy(deliverGroundPos);
        this.courierGroup.lookAt(this.girlReceiveWorldPos.x, deliverGroundPos.y, this.girlReceiveWorldPos.z);
        callbacks.onDelivered();
      },
      undefined,
      tDeliverStart
    );
    tl.to(this.trailMat.uniforms.uOpacity, { value: 0, duration: 0.35 }, tDeliverStart - 0.08);

    // Pass the refined miniature jewel crystal bauble smoothly from Santa's hand into the Girl's raised right hand!
    tl.to(
      this.carriedOrbGroup.position,
      {
        x: this.girlReceiveWorldPos.x,
        y: this.girlReceiveWorldPos.y + 0.04,
        z: this.girlReceiveWorldPos.z,
        duration: 0.56,
        ease: 'power2.inOut',
      },
      tDeliverStart + 0.08
    );

    // ---- BEAT 5: POETIC BOTTOM-TO-TOP AURORA FIREFLY ASCENSION EXIT -> THEN ORB BLOOMS! ----
    tl.call(() => {
      this.courierPose = 'dissolve';
    }, undefined, tDissolveStart);

    tl.to(
      disProxy,
      {
        v: 1,
        duration: dissolveDur,
        ease: 'power1.inOut',
        onUpdate: () => {
          this.courierDissolve = disProxy.v;
        },
        onComplete: () => {
          this.courierReveal = 0;
          this.courierDissolve = 0;
          this.courierGroup.visible = false;
        },
      },
      tDissolveStart
    );

    // Final refined starlight bloom transition into the gilded Polaroid modal!
    tl.call(() => {
      this.courierPose = 'bloom';
    }, undefined, tBloomStart);

    tl.to(
      this.carriedOrbGroup.position,
      {
        x: 0.34,
        y: 1.54,
        z: 4.10,
        duration: bloomDur,
        ease: 'power2.in',
      },
      tBloomStart
    );
    tl.to(
      this.carriedOrbGroup.scale,
      {
        x: 2.35,
        y: 2.35,
        z: 2.35,
        duration: bloomDur,
        ease: 'power2.in',
      },
      tBloomStart
    );
    tl.to(this.carriedOrbBloomMat.uniforms.uOpacity, { value: 0.82, duration: 0.26, ease: 'power2.out' }, tBloomStart);

    tl.call(
      () => {
        this.carriedOrbGroup.visible = false;
        this.carriedOrbBloomMat.uniforms.uOpacity.value = 0;
        this.trailPoints.visible = false;
        callbacks.onOpenReady();
      },
      undefined,
      tOpenReady
    );
  }

  /**
   * Called after closing the Polaroid modal: clears fetch state & ensures Particle Santa & Reindeer remain hidden.
   */
  /**
   * 9/9 Finale choreography: turns the Boy & Girl hand-in-hand to gaze toward the Aurora Tree &
   * distant mountain horizon (backs facing the wide-angle camera!), ensuring they're visible even if
   * the user collected all 9 orbs before morphing to the Heart!
   */
  public enterFinaleBackViewPose(): void {
    if (!this.isCoupleUnlocked) {
      this.isCoupleUnlocked = true;
      const proxy = { v: this.coupleReveal };
      gsap.to(proxy, {
        v: 1,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: () => {
          this.coupleReveal = proxy.v;
        },
      });
    }
    gsap.to(this.coupleGroup.rotation, {
      y: Math.PI,
      duration: 1.5,
      ease: 'power2.inOut',
    });
  }

  /** Boy lifts his outer arm pointing lovingly toward the falling meteors & distant glowing mountain peak! */
  public setPointingAtMeteors(active: boolean): void {
    this.finalePointTarget = active ? 1 : 0;
  }

  /** Smoothly turns the hand-holding Boy & Girl right back around to face front & lowers pointing arm! */
  public resetCoupleToFront(): void {
    this.finalePointTarget = 0;
    gsap.to(this.coupleGroup.rotation, {
      y: 0,
      duration: 1.25,
      ease: 'power2.inOut',
    });
  }

  public finishDelivery(): void {
    this.isFetching = false;
    this.courierPose = 'idle';
    this.courierReveal = 0;
    this.courierDissolve = 0;
    this.particleCourier.setReveal(0);
    this.particleCourier.setDissolve(0);
    this.courierGroup.visible = false;
    this.carriedOrbGroup.visible = false;
    this.trailPoints.visible = false;
    this.whistleWaveMat.uniforms.uOpacity.value = 0;
  }

  public update(elapsedTime: number, camera: THREE.Camera, anyMorph: number): void {
    const morphVis = 1.0 - THREE.MathUtils.smoothstep(anyMorph, 0.02, 0.34);

    // 1. Update Refined Hand-Holding Couple Figurines
    const cVis = this.coupleReveal * morphVis;
    this.coupleGroup.visible = cVis > 0.01;
    this.coupleSpotLight.intensity = cVis * 0.62;
    this.lanternGlowMat.opacity = cVis * (0.85 + 0.15 * Math.sin(elapsedTime * 3.6));
    this.catchlightMat.opacity = cVis * 0.96;
    this.clearingGlowMat.uniforms.uOpacity.value = cVis;
    this.clearingGlowMat.uniforms.uTime.value = elapsedTime;
    this.handHeartMat.uniforms.uOpacity.value = cVis * 0.72;
    this.handHeartMat.uniforms.uTime.value = elapsedTime;
    this.handHeartPlane.lookAt(camera.position);
    this.whistleWavePlane.lookAt(camera.position);

    if (this.coupleGroup.visible) {
      const s = 0.35 + 0.65 * Math.min(1, this.coupleReveal);
      this.coupleGroup.scale.setScalar(s * 1.15);
      this.coupleMaterials.forEach((m) => {
        m.opacity = cVis;
        const shouldBeTransparent = cVis < 0.985;
        if (m.transparent !== shouldBeTransparent) {
          m.transparent = shouldBeTransparent;
          m.depthWrite = !shouldBeTransparent;
          m.needsUpdate = true;
        }
      });

      const whistling = this.courierPose === 'whistle' ? 1 : 0;
      const receiving = this.courierPose === 'deliver' || this.courierPose === 'dissolve' || this.courierPose === 'bloom' ? 1 : 0;
      const watching = this.courierPose === 'run_up' || this.courierPose === 'pluck' || this.courierPose === 'slide_down' ? 1 : 0;

      this.boyWhistleAmount += (whistling - this.boyWhistleAmount) * 0.36;
      this.girlReceiveAmount += (receiving - this.girlReceiveAmount) * 0.14;
      this.boyLookUpAmount += (watching - this.boyLookUpAmount) * 0.12;
      this.finalePointAmount += (this.finalePointTarget - this.finalePointAmount) * 0.07;

      const sway = Math.sin(elapsedTime * 1.45) * 0.008;
      this.boyGroup.position.y = sway;
      this.girlGroup.position.y = sway;

      // Boy outer left arm: hangs down normally, lifts to whistle, OR points high diagonally up-left so silhouette reads clearly from behind!
      const pt = this.finalePointAmount;
      this.boyOuterArm.rotation.x =
        -this.boyWhistleAmount * 1.72 - this.boyLookUpAmount * 0.48 - pt * 2.22;
      this.boyOuterArm.rotation.z =
        -0.04 + this.boyWhistleAmount * 0.62 - this.boyLookUpAmount * 0.12 + pt * 0.76;
      this.boyGroup.rotation.y =
        0.09 - this.boyWhistleAmount * 0.12 + this.girlReceiveAmount * 0.20 + pt * 0.28;

      // Girl hangs outer right arm naturally down, lifting gracefully forward when Santa hands her the crystal orb,
      // and leans fondly slightly toward the Boy as they watch the meteor shower together!
      this.girlOuterArm.rotation.x = -this.girlReceiveAmount * 1.08;
      this.girlOuterArm.rotation.z = 0.04 + this.girlReceiveAmount * 0.16;
      this.girlGroup.rotation.y = -0.09 + this.girlReceiveAmount * 0.28 + pt * 0.24;
    }

    // 2. Update Whistle-Summoned Particle Santa & Golden-Antlered Reindeer!
    const effCourierVis = this.courierReveal * morphVis;
    this.courierGroup.visible = effCourierVis > 0.005 && this.courierDissolve < 0.998;
    if (this.courierGroup.visible) {
      const targetPose =
        this.courierPose === 'run_up'
          ? 1.0
          : this.courierPose === 'slide_down'
          ? 1.72
          : 0.0;
      const targetReach =
        this.courierPose === 'pluck' || this.courierPose === 'deliver' ? 1.0 : 0.0;

      const poseLerp = this.courierPose === 'deliver' ? 0.34 : 0.18;
      this.courierPoseVal += (targetPose - this.courierPoseVal) * poseLerp;
      this.santaHandReachVal += (targetReach - this.santaHandReachVal) * 0.22;

      this.particleCourier.setReveal(effCourierVis);
      this.particleCourier.setDissolve(this.courierDissolve);
      this.particleCourier.setPose(this.courierPoseVal);
      this.particleCourier.setHandReach(this.santaHandReachVal);
      this.particleCourier.update(elapsedTime);
    }

    // 3. Carried miniature jewel crystal orb inner galaxy + core gem rotation + bloom flare!
    if (this.carriedOrbGroup.visible) {
      this.carriedOrbRimMat.uniforms.uTime.value = elapsedTime;
      this.carriedOrbCoreGem.rotation.y = elapsedTime * 2.2;
      this.carriedOrbCoreGem.rotation.x = Math.sin(elapsedTime * 1.4) * 0.4;
      this.carriedOrbGalaxy.rotation.y = -elapsedTime * 1.6;
      this.carriedOrbBloomMat.uniforms.uTime.value = elapsedTime;
      this.carriedOrbPlane.lookAt(camera.position);
    }

    // 4. Update ribbon-run golden-cyan sparkle trail
    if (this.trailPoints.visible) {
      for (let i = 0; i < this.trailLen - 1; i++) {
        this.trailHistory[i].copy(this.trailHistory[i + 1]);
      }
      this.trailHistory[this.trailLen - 1].copy(this.courierGroup.position);
      this.trailHistory[this.trailLen - 1].y += 0.36;

      for (let i = 0; i < this.trailLen; i++) {
        const pt = this.trailHistory[i];
        this.trailPositions[i * 3] = pt.x;
        this.trailPositions[i * 3 + 1] = pt.y;
        this.trailPositions[i * 3 + 2] = pt.z;
      }
      (this.trailPoints.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    }
  }
}
