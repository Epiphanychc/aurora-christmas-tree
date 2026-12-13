import * as THREE from 'three';
import type { MemoryItem } from '../config/personal';
import type { AudioMetrics } from '../audio/AudioEngine';

// Haute-Joaillerie optical cut-crystal shell: crystal-clear interior + razor-fine prismatic dispersion rim + dual specular glints!
const crystalShellVertexShader = /* glsl */ `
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

const crystalShellFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uVisited;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uPhase;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

    // Ultra-crisp lead-crystal Fresnel profile: glassy clear center, luminous prismatic edge!
    float fresnelSharp = pow(max(1.0 - ndotv, 0.0001), 3.2);
    float fresnelSoft  = pow(max(1.0 - ndotv, 0.0001), 1.65);

    // Prismatic chromatic dispersion along the curved glass rim (subtle sapphire -> aqua -> pearl -> rose)
    float dispPhase = vLocalPos.y * 9.0 + vLocalPos.x * 5.0 + uTime * 1.15 + uPhase;
    vec3 prismA = vec3(0.46, 0.96, 0.94); // arctic diamond aqua
    vec3 prismB = vec3(0.98, 0.62, 0.88); // sakura rose-quartz fire
    vec3 prismC = vec3(0.84, 0.88, 1.00); // pure optical ice-white
    vec3 unvisitedRim = mix(mix(prismA, prismB, 0.5 + 0.5 * sin(dispPhase)), prismC, fresnelSharp * 0.55);

    vec3 visitedRim = mix(vec3(1.0, 0.88, 0.58), vec3(1.0, 0.96, 0.84), 0.5 + 0.5 * sin(dispPhase));
    vec3 rimCol = mix(unvisitedRim, visitedRim, uVisited);

    // Twin optical studio key-light reflections on curved blown glass
    vec3 L1 = normalize(vec3(0.55, 0.72, 0.65));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0001), 96.0);

    vec3 L2 = normalize(vec3(-0.62, -0.35, 0.70));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0001), 42.0) * 0.45;

    // Subtle internal caustic band across lower crystal bowl (100% NaN-safe!)
    float cDy = (vLocalPos.y + 0.09) * 14.0;
    float caustic = exp(-(cDy * cDy)) * fresnelSoft * 0.35;

    float pulse = 0.88 + 0.12 * sin(uTime * 2.1 + uPhase);
    vec3 col = rimCol * (fresnelSharp * 1.08 + fresnelSoft * 0.20 + caustic) * pulse
             + vec3(1.0, 0.98, 0.96) * (spec1 * 1.25 + spec2 * 0.55);
    col *= (1.0 + uHover * 0.38);

    float alpha = (fresnelSharp * 0.78 + fresnelSoft * 0.14 + spec1 * 0.85 + spec2 * 0.35 + caustic * 0.4) * (1.0 + uHover * 0.25) * uOpacity;
    gl_FragColor = vec4(min(col, vec3(1.55)), clamp(alpha, 0.0, 0.92));
  }
`;

// Miniature dual-helix aurora stardust nebula sealed INSIDE each crystal jewel!
const innerNebulaVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uVisited;
  uniform float uHover;
  uniform float uPhase;

  attribute float aRadius;
  attribute float aAngle;
  attribute float aY;
  attribute float aSpeed;
  attribute float aSize;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float ang = aAngle + uTime * aSpeed + uPhase;
    vec3 p = vec3(
      cos(ang) * aRadius,
      aY + sin(uTime * 1.7 + aAngle * 2.0) * 0.015,
      sin(ang) * aRadius
    );

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.0, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (20.0 / dist), 1.2, 6.2);

    vec3 cUnvisited = mix(vec3(0.45, 0.96, 0.92), vec3(0.98, 0.62, 0.88), 0.5 + 0.5 * sin(aAngle + uPhase));
    vec3 cVisited = mix(vec3(1.0, 0.92, 0.64), vec3(1.0, 0.80, 0.88), 0.5 + 0.5 * cos(aAngle));
    vColor = mix(cUnvisited, cVisited, uVisited) * (1.18 + uHover * 0.42);
    vAlpha = 0.80 + 0.20 * sin(uTime * 3.4 + aAngle * 4.0);
  }
`;

const innerNebulaFragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    gl_FragColor = vec4(min(vColor * (0.92 + core * 0.55), vec3(1.55)), core * vAlpha * uOpacity);
  }
`;

// Crisp pinpoint diamond star-glint on the upper crystal facet
const glintVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const glintFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uVisited;
  uniform float uHover;
  uniform float uPhase;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);
    float core = exp(-r * r * 150.0);
    float rayH = exp(-abs(p.y) * 72.0) * exp(-abs(p.x) * 8.5);
    float rayV = exp(-abs(p.x) * 72.0) * exp(-abs(p.y) * 8.5);

    float twinkle = 0.62 + 0.38 * sin(uTime * 2.4 + uPhase);
    float lum = (core * 0.88 + (rayH + rayV) * (0.42 + uHover * 0.55)) * twinkle;

    vec3 cUnvisited = vec3(0.90, 0.96, 1.0);
    vec3 cVisited = vec3(1.0, 0.93, 0.72);
    vec3 col = mix(cUnvisited, cVisited, uVisited);

    gl_FragColor = vec4(min(col * lum * 0.95, vec3(1.38)), clamp(lum, 0.0, 0.85) * uOpacity);
  }
`;

function createAuroraEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#040612');

  const panels: Array<{ pos: [number, number, number]; scale: [number, number, number]; color: string }> = [
    { pos: [6, 5, 4], scale: [6.5, 2.8, 0.2], color: '#5eead4' },
    { pos: [-6, 6, 3], scale: [7.5, 2.8, 0.2], color: '#c084fc' },
    { pos: [0, 7, -6], scale: [9.5, 3.2, 0.2], color: '#f472b6' },
    { pos: [4, -2, 6], scale: [4.5, 1.4, 0.2], color: '#ffe9b0' },
    { pos: [-5, 1, -5], scale: [5.5, 1.6, 0.2], color: '#38bdf8' },
    { pos: [0, 8, 2], scale: [3.5, 3.5, 0.2], color: '#fff8e6' },
  ];

  panels.forEach(({ pos, scale, color }) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color })
    );
    mesh.position.set(...pos);
    mesh.scale.set(...scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  });

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}

/**
 * Builds a sleek faceted 4-point crystal star geometry for the floating miniature keepsake core!
 */
function createInnerStarJewelGeo(radius: number): THREE.BufferGeometry {
  const geo = new THREE.OctahedronGeometry(radius, 0);
  geo.scale(0.82, 1.42, 0.82);
  return geo;
}

/**
 * Builds a graceful baroque faceted teardrop crystal finial for the bottom pendant of each heirloom bauble!
 */
function createTeardropCrystalGeo(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.001, -0.095),
    new THREE.Vector2(0.024, -0.068),
    new THREE.Vector2(0.032, -0.042),
    new THREE.Vector2(0.022, -0.015),
    new THREE.Vector2(0.006, 0.002),
    new THREE.Vector2(0.001, 0.002),
  ];
  return new THREE.LatheGeometry(pts, 8); // 8 crisp diamond facets!
}

export interface MemoryOrbNode {
  item: MemoryItem;
  pivot: THREE.Group;
  hitMesh: THREE.Mesh;
  glassMaterial: THREE.MeshPhysicalMaterial;
  rimMaterial: THREE.ShaderMaterial;
  coreMaterial: THREE.MeshPhysicalMaterial;
  nebulaMaterial: THREE.ShaderMaterial;
  glintMesh: THREE.Mesh;
  glintMaterial: THREE.ShaderMaterial;
  goldMaterial: THREE.MeshStandardMaterial;
  filigreeGroup: THREE.Group;
  innerStarGroup: THREE.Group;
  basePos: THREE.Vector3;
  tierNorm: number;
  phase: number;
  visited: boolean;
  hoverAmount: number;
}

/**
 * Haute-Joaillerie Fabergé-Inspired Memory Crystal Orbs (9 Heirloom Blown-Glass Jewels):
 * - Ultra-clear optical cut-crystal glass shell with prismatic dispersion & dual studio speculars (zero plastic murk!)
 * - Delicate brushed-gold celestial filigree rings + 12 studded pearl micro-beads along the equator
 * - Sculpted multi-tiered Baroque lotus crown cap + hanging chain + faceted bottom teardrop crystal pendant
 * - Floating dual-star crystal keepsake core & 64-particle swirling aurora galaxy sealed inside!
 */
export class MemoryOrbs {
  public readonly group = new THREE.Group();
  public readonly nodes: MemoryOrbNode[] = [];
  public readonly hitMeshes: THREE.Mesh[] = [];
  private readonly envMap: THREE.Texture;
  private pluckedOrbId: number | null = null;

  constructor(memories: MemoryItem[], renderer: THREE.WebGLRenderer, pixelRatio: number) {
    this.envMap = createAuroraEnvMap(renderer);

    const orbR = 0.238;
    const orbGeo = new THREE.SphereGeometry(orbR, 48, 48);
    const rimShellGeo = new THREE.SphereGeometry(orbR + 0.004, 48, 48);

    // Ultra-fine Fabergé brushed-gold filigree geometry (razor-delicate jewelry wire!)
    const filigreeRingGeo = new THREE.TorusGeometry(orbR + 0.011, 0.0048, 10, 56);
    const equatorRingGeo = new THREE.TorusGeometry(orbR + 0.009, 0.0054, 10, 56);
    const microBeadGeo = new THREE.SphereGeometry(0.011, 10, 10);

    // Multi-tiered Baroque lotus crown cap
    const crownBaseGeo = new THREE.TorusGeometry(0.078, 0.011, 10, 28);
    const crownLotusGeo = new THREE.CylinderGeometry(0.058, 0.084, 0.036, 12);
    const crownNeckGeo = new THREE.CylinderGeometry(0.032, 0.052, 0.044, 16);
    const eyeletGeo = new THREE.TorusGeometry(0.025, 0.006, 10, 22);
    const threadGeo = new THREE.CylinderGeometry(0.0038, 0.0038, 0.36, 6);

    // Bottom baroque finial + faceted teardrop diamond crystal pendant!
    const botCupGeo = new THREE.ConeGeometry(0.052, 0.048, 12);
    const botLoopGeo = new THREE.TorusGeometry(0.015, 0.004, 8, 16);
    const teardropGeo = createTeardropCrystalGeo();

    // Floating dual-star crystal keepsake core inside the orb
    const innerStarGeo = createInnerStarJewelGeo(0.072);
    const innerRingGeo = new THREE.TorusGeometry(0.095, 0.0035, 8, 36);

    const glintGeo = new THREE.PlaneGeometry(0.76, 0.76);
    const hitGeo = new THREE.SphereGeometry(0.50, 14, 14);

    const total = memories.length;
    memories.forEach((item, idx) => {
      const t = (idx + 0.55) / (total + 0.55);
      const y = 1.45 + t * 6.9;
      const treeRadiusAtY = 3.44 * Math.pow(1.0 - (y - 0.5) / 9.1, 0.92);
      const r = Math.max(0.74, treeRadiusAtY + 0.20);
      const angle = idx * 2.34 + 0.55;

      const basePos = new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
      const pivot = new THREE.Group();
      pivot.position.copy(basePos);

      // 1. Ultra-Clear Optical Blown-Glass Core Shell (crystal clarity — zero murky plastic!)
      const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d8f0ff'),
        emissive: new THREE.Color('#283c68'),
        emissiveIntensity: 0.14,
        roughness: 0.02,
        metalness: 0.04,
        ior: 1.54,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        iridescence: 1.0,
        iridescenceIOR: 1.42,
        iridescenceThicknessRange: [160, 480],
        envMap: this.envMap,
        envMapIntensity: 2.2,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const glassMesh = new THREE.Mesh(orbGeo, glassMaterial);
      glassMesh.renderOrder = 3;
      glassMesh.frustumCulled = false;
      pivot.add(glassMesh);

      // 1b. Optical Prismatic Dispersion Crystal Rim + Dual Specular Glints!
      const rimMaterial = new THREE.ShaderMaterial({
        vertexShader: crystalShellVertexShader,
        fragmentShader: crystalShellFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uVisited: { value: 0 },
          uHover: { value: 0 },
          uOpacity: { value: 0 },
          uPhase: { value: idx * 1.25 },
        },
      });
      const rimMesh = new THREE.Mesh(rimShellGeo, rimMaterial);
      rimMesh.renderOrder = 4;
      rimMesh.frustumCulled = false;
      pivot.add(rimMesh);

      // 2. Swirling 64-Star Miniature Aurora Galaxy Sealed Inside the Crystal!
      const nebulaCount = 64;
      const nPos = new Float32Array(nebulaCount * 3);
      const nRad = new Float32Array(nebulaCount);
      const nAng = new Float32Array(nebulaCount);
      const nY = new Float32Array(nebulaCount);
      const nSpd = new Float32Array(nebulaCount);
      const nSize = new Float32Array(nebulaCount);

      for (let p = 0; p < nebulaCount; p++) {
        const strand = p % 2 === 0 ? 0 : Math.PI;
        const frac = p / nebulaCount;
        const rr = 0.042 + Math.sin(frac * Math.PI) * 0.135;
        const aa = frac * Math.PI * 4.0 + strand + (Math.random() - 0.5) * 0.45;
        const yy = (frac - 0.5) * 0.25 + (Math.random() - 0.5) * 0.03;
        nPos[p * 3] = Math.cos(aa) * rr;
        nPos[p * 3 + 1] = yy;
        nPos[p * 3 + 2] = Math.sin(aa) * rr;
        nRad[p] = rr;
        nAng[p] = aa;
        nY[p] = yy;
        nSpd[p] = (0.42 + Math.random() * 0.65) * (p % 2 === 0 ? 1 : -1);
        nSize[p] = 0.55 + Math.random() * 1.05;
      }

      const nebulaGeo = new THREE.BufferGeometry();
      nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nPos, 3));
      nebulaGeo.setAttribute('aRadius', new THREE.BufferAttribute(nRad, 1));
      nebulaGeo.setAttribute('aAngle', new THREE.BufferAttribute(nAng, 1));
      nebulaGeo.setAttribute('aY', new THREE.BufferAttribute(nY, 1));
      nebulaGeo.setAttribute('aSpeed', new THREE.BufferAttribute(nSpd, 1));
      nebulaGeo.setAttribute('aSize', new THREE.BufferAttribute(nSize, 1));

      const nebulaMaterial = new THREE.ShaderMaterial({
        vertexShader: innerNebulaVertexShader,
        fragmentShader: innerNebulaFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: pixelRatio },
          uVisited: { value: 0 },
          uHover: { value: 0 },
          uOpacity: { value: 0 },
          uPhase: { value: idx * 1.37 },
        },
      });
      pivot.add(new THREE.Points(nebulaGeo, nebulaMaterial));

      // 3. Haute-Joaillerie Brushed Champagne-Gold Filigree Cage, Lotus Crown & Bottom Teardrop Finial!
      const goldMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#f2d69b'),
        metalness: 0.94,
        roughness: 0.16,
        envMap: this.envMap,
        envMapIntensity: 2.2,
        emissive: new THREE.Color('#704e18'),
        emissiveIntensity: 0.34,
        transparent: true,
        opacity: 0,
      });

      // Delicate filigree cage: equatorial beaded belt + 2 slanted celestial astrolabe orbit ribs!
      const filigreeGroup = new THREE.Group();
      const eqRing = new THREE.Mesh(equatorRingGeo, goldMaterial);
      eqRing.rotation.x = Math.PI / 2;
      filigreeGroup.add(eqRing);

      // 12 miniature pearl-gold jewel studs around the equator band
      for (let b = 0; b < 12; b++) {
        const ba = (b / 12) * Math.PI * 2;
        const bead = new THREE.Mesh(microBeadGeo, goldMaterial);
        bead.position.set(Math.cos(ba) * (orbR + 0.011), 0, Math.sin(ba) * (orbR + 0.011));
        filigreeGroup.add(bead);
      }

      // Twin razor-slender crossed meridian gold filigree arches embracing the crystal!
      const arch1 = new THREE.Mesh(filigreeRingGeo, goldMaterial);
      arch1.rotation.y = Math.PI * 0.25;
      arch1.rotation.x = 0.18;
      const arch2 = new THREE.Mesh(filigreeRingGeo, goldMaterial);
      arch2.rotation.y = -Math.PI * 0.25;
      arch2.rotation.x = -0.18;
      filigreeGroup.add(arch1, arch2);
      pivot.add(filigreeGroup);

      // Sculpted Multi-Tiered Baroque Lotus Crown Cap + Hanging Chain
      const crownBase = new THREE.Mesh(crownBaseGeo, goldMaterial);
      crownBase.rotation.x = Math.PI / 2;
      crownBase.position.y = orbR - 0.012;
      const crownLotus = new THREE.Mesh(crownLotusGeo, goldMaterial);
      crownLotus.position.y = orbR + 0.008;
      const crownNeck = new THREE.Mesh(crownNeckGeo, goldMaterial);
      crownNeck.position.y = orbR + 0.044;
      const eyeletMesh = new THREE.Mesh(eyeletGeo, goldMaterial);
      eyeletMesh.position.y = orbR + 0.082;
      const threadMesh = new THREE.Mesh(threadGeo, goldMaterial);
      threadMesh.position.y = orbR + 0.275;
      pivot.add(crownBase, crownLotus, crownNeck, eyeletMesh, threadMesh);

      // Bottom Baroque Finial Cup + Faceted Teardrop Crystal Pendant!
      const botCup = new THREE.Mesh(botCupGeo, goldMaterial);
      botCup.rotation.x = Math.PI;
      botCup.position.y = -(orbR + 0.012);
      const botLoop = new THREE.Mesh(botLoopGeo, goldMaterial);
      botLoop.position.y = -(orbR + 0.045);
      pivot.add(botCup, botLoop);

      // 4. Floating Faceted Dual-Star Crystal Keepsake Core + Teardrop Crystal Pendant!
      const coreMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#c8f6ff'),
        emissive: new THREE.Color('#80d4f8'),
        emissiveIntensity: 0.48,
        roughness: 0.06,
        metalness: 0.18,
        clearcoat: 1.0,
        iridescence: 1.0,
        envMap: this.envMap,
        envMapIntensity: 2.2,
        transparent: true,
        opacity: 0,
      });

      const teardropMesh = new THREE.Mesh(teardropGeo, coreMaterial);
      teardropMesh.position.y = -(orbR + 0.056);
      pivot.add(teardropMesh);

      const innerStarGroup = new THREE.Group();
      const starA = new THREE.Mesh(innerStarGeo, coreMaterial);
      const starB = new THREE.Mesh(innerStarGeo, coreMaterial);
      starB.rotation.z = Math.PI / 2;
      const innerHalo = new THREE.Mesh(innerRingGeo, goldMaterial);
      innerHalo.rotation.x = Math.PI * 0.35;
      innerStarGroup.add(starA, starB, innerHalo);
      pivot.add(innerStarGroup);

      // 5. Crisp Pinpoint Diamond Cross-Glint on upper crystal highlight
      const glintMaterial = new THREE.ShaderMaterial({
        vertexShader: glintVertexShader,
        fragmentShader: glintFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uVisited: { value: 0 },
          uHover: { value: 0 },
          uPhase: { value: idx * 1.25 },
        },
      });
      const glintMesh = new THREE.Mesh(glintGeo, glintMaterial);
      glintMesh.position.set(0.085, 0.105, 0.105);
      pivot.add(glintMesh);

      const hitMesh = new THREE.Mesh(hitGeo, new THREE.MeshBasicMaterial({ visible: false }));
      hitMesh.userData = { memoryId: item.id };
      pivot.add(hitMesh);

      this.group.add(pivot);
      this.hitMeshes.push(hitMesh);

      this.nodes.push({
        item,
        pivot,
        hitMesh,
        glassMaterial,
        rimMaterial,
        coreMaterial,
        nebulaMaterial,
        glintMesh,
        glintMaterial,
        goldMaterial,
        filigreeGroup,
        innerStarGroup,
        basePos,
        tierNorm: t,
        phase: idx * 1.25,
        visited: false,
        hoverAmount: 0,
      });
    });
  }

  public setPixelRatio(pr: number): void {
    this.nodes.forEach((n) => {
      n.nebulaMaterial.uniforms.uPixelRatio.value = pr;
    });
  }

  public setPluckedOrbId(id: number | null): void {
    this.pluckedOrbId = id;
  }

  public markVisited(memoryId: number): { newlyVisited: boolean; visitedCount: number } {
    const node = this.nodes.find((n) => n.item.id === memoryId);
    let newlyVisited = false;
    if (node && !node.visited) {
      node.visited = true;
      newlyVisited = true;
      node.glassMaterial.color.set('#ffe8b8');
      node.glassMaterial.emissive.set('#8a5a1e');
      node.coreMaterial.color.set('#fff3cc');
      node.coreMaterial.emissive.set('#f2be68');
    }
    const visitedCount = this.nodes.filter((n) => n.visited).length;
    return { newlyVisited, visitedCount };
  }

  public getNodeById(memoryId: number): MemoryOrbNode | undefined {
    return this.nodes.find((n) => n.item.id === memoryId);
  }

  public getOrbScreenPosition(memoryId: number, camera: THREE.Camera): { x: number; y: number } | null {
    const node = this.getNodeById(memoryId);
    if (!node || !node.pivot.visible) return null;
    const wp = new THREE.Vector3();
    node.pivot.getWorldPosition(wp);
    wp.project(camera);
    if (wp.z > 1) return null;
    return {
      x: (wp.x * 0.5 + 0.5) * window.innerWidth,
      y: (-wp.y * 0.5 + 0.5) * window.innerHeight,
    };
  }

  public update(
    elapsedTime: number,
    delta: number,
    camera: THREE.Camera,
    audio: AudioMetrics,
    growTime: number,
    morph: number,
    hoveredId: number | null
  ): void {
    this.group.rotation.y += delta * (morph > 0.5 ? 0.12 : 0.064);

    const cascadeFront = THREE.MathUtils.smoothstep(growTime, 0.66, 0.98);
    const morphVisibility = 1.0 - THREE.MathUtils.smoothstep(morph, 0.02, 0.34);

    this.nodes.forEach((node) => {
      const invTier = 1.0 - node.tierNorm;
      const orbWake = THREE.MathUtils.smoothstep(cascadeFront, invTier * 0.72, invTier * 0.72 + 0.28);
      const visibility = orbWake * morphVisibility;

      const isPlucked = this.pluckedOrbId === node.item.id;
      node.pivot.visible = !isPlucked && visibility > 0.01;
      if (!node.pivot.visible) return;

      const isHovered = hoveredId === node.item.id;
      node.hoverAmount += ((isHovered ? 1 : 0) - node.hoverAmount) * 0.14;

      node.pivot.position.y =
        node.basePos.y + Math.sin(elapsedTime * 1.45 + node.phase) * 0.028 + node.hoverAmount * 0.065;
      node.pivot.rotation.z = Math.sin(elapsedTime * 1.15 + node.phase) * 0.035;

      // Subtle living jewelry spin of the filigree cage & counter-rotating inner star jewel!
      node.filigreeGroup.rotation.y = elapsedTime * 0.22 + node.phase;
      node.innerStarGroup.rotation.y = -elapsedTime * 1.15 + node.phase;
      node.innerStarGroup.rotation.x = Math.sin(elapsedTime * 0.85 + node.phase) * 0.32;

      const targetScale = (0.72 + 0.28 * orbWake) * (1.0 + node.hoverAmount * 0.26);
      node.pivot.scale.setScalar(targetScale);

      const visitedVal = node.nebulaMaterial.uniforms.uVisited.value as number;
      const nextVisited = visitedVal + ((node.visited ? 1 : 0) - visitedVal) * 0.08;

      // Ultra-clear glass transparency -> never looks opaque or plastic!
      node.glassMaterial.opacity = visibility * (0.20 + node.hoverAmount * 0.10);
      node.glassMaterial.emissiveIntensity =
        (node.visited ? 0.28 : 0.14) + node.hoverAmount * 0.28 + audio.mid * 0.12;

      node.rimMaterial.uniforms.uTime.value = elapsedTime;
      node.rimMaterial.uniforms.uVisited.value = nextVisited;
      node.rimMaterial.uniforms.uHover.value = node.hoverAmount;
      node.rimMaterial.uniforms.uOpacity.value = visibility;

      node.goldMaterial.opacity = visibility * 0.98;
      node.coreMaterial.opacity = visibility * (0.86 + node.hoverAmount * 0.14);

      node.nebulaMaterial.uniforms.uTime.value = elapsedTime;
      node.nebulaMaterial.uniforms.uVisited.value = nextVisited;
      node.nebulaMaterial.uniforms.uHover.value = node.hoverAmount;
      node.nebulaMaterial.uniforms.uOpacity.value = visibility;

      node.glintMesh.lookAt(camera.position);
      node.glintMaterial.uniforms.uTime.value = elapsedTime;
      node.glintMaterial.uniforms.uOpacity.value = visibility * (0.68 + node.hoverAmount * 0.30);
      node.glintMaterial.uniforms.uVisited.value = nextVisited;
      node.glintMaterial.uniforms.uHover.value = node.hoverAmount;
    });
  }
}
