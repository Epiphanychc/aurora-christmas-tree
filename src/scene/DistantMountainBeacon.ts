import * as THREE from 'three';
import gsap from 'gsap';

const mountainMotesVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;
  uniform float uHover;

  attribute float aSize;
  attribute float aPhase;
  attribute float aDelay;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float localVis = smoothstep(aDelay, min(0.99, aDelay + 0.36), uReveal);
    vec3 pos = position;
    // Whisper-gentle mountain air shimmer
    pos.y += sin(uTime * 1.4 + aPhase) * 0.08 * localVis;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(8.0, -mvPos.z);
    float twinkle = 0.55 + 0.45 * sin(uTime * (2.2 + fract(aPhase) * 2.4) + aPhase * 12.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (92.0 / dist) * (1.0 + uHover * 0.32), 1.8, 12.0);

    vColor = aColor * (0.95 + twinkle * 0.45 + uHover * 0.28);
    vAlpha = localVis * (0.45 + 0.55 * twinkle);
  }
`;

const mountainMotesFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    float crossRay = (exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 4.5) + exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 4.5)) * 0.42;
    float shape = core * 0.88 + crossRay;
    gl_FragColor = vec4(min(vColor * (0.95 + core * 0.4), vec3(1.45)), clamp(shape * vAlpha, 0.0, 0.96));
  }
`;

const beaconHaloVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const beaconHaloFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    if (uReveal <= 0.005) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float pulse = 0.78 + 0.22 * sin(uTime * 2.1);
    float core = exp(-r * r * 18.0) * 0.72;
    float rayH = exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 2.6) * (0.58 + uHover * 0.35);
    float rayV = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 2.6) * (0.58 + uHover * 0.35);

    // Delicate breathing interactive sonar ring inviting a click!
    float ringPhase = fract(uTime * 0.42);
    float rRing = 0.22 + ringPhase * 0.68;
    float dr = (r - rRing) * 24.0;
    float ring = exp(-(dr * dr)) * (1.0 - smoothstep(0.45, 1.0, ringPhase)) * (0.42 + uHover * 0.42);

    vec3 col = mix(vec3(1.0, 0.90, 0.68), vec3(0.98, 0.64, 0.86), smoothstep(0.12, 0.82, r));
    col = mix(col, vec3(0.55, 0.95, 0.92), uHover * 0.35);
    float lum = (core + rayH + rayV + ring) * pulse;
    gl_FragColor = vec4(min(col * lum, vec3(1.25)), clamp(lum * uReveal, 0.0, 0.88));
  }
`;

/**
 * Distant Nordic Alpine Mountain Peak & Interactive Starlight Glow ("远处山上的点点微光")!
 * - Positioned naturally along the distant left horizon (-15.0, 0, -34.0) right where the finale meteors descend.
 * - After the Boy points toward the falling meteors, delicate twinkling clusters of golden-rose starlight
 *   gradually awaken across the mountainside; clicking the glowing beacon opens the secret confession reveal!
 */
export class DistantMountainBeacon {
  public readonly group = new THREE.Group();
  public readonly hitTarget: THREE.Mesh;
  public readonly beaconWorldPos = new THREE.Vector3(-15.0, 3.65, -33.2);

  private readonly motesMat: THREE.ShaderMaterial;
  private readonly haloMat: THREE.ShaderMaterial;
  private readonly haloPlane: THREE.Mesh;
  private reveal = 0;
  private hoverAmount = 0;
  public isInteractive = false;

  constructor(pixelRatio: number) {
    // 1. Subtle 3D distant alpine mountain peak silhouette nestled seamlessly into the left horizon ridge
    const ridgeGeo = new THREE.ConeGeometry(12.5, 5.2, 7);
    ridgeGeo.scale(1.35, 1.0, 0.65);
    const ridgeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#070b1a'),
      transparent: true,
      opacity: 0.92,
      depthWrite: true,
    });
    const peakMesh = new THREE.Mesh(ridgeGeo, ridgeMat);
    peakMesh.position.set(-15.2, 2.1, -35.8);
    peakMesh.rotation.y = 0.45;
    this.group.add(peakMesh);

    // Secondary soft shoulder ridge flanking the main peak
    const shoulderGeo = new THREE.ConeGeometry(9.5, 3.5, 6);
    shoulderGeo.scale(1.5, 1.0, 0.6);
    const shoulderMesh = new THREE.Mesh(shoulderGeo, ridgeMat);
    shoulderMesh.position.set(-22.5, 1.35, -37.2);
    shoulderMesh.rotation.y = -0.3;
    this.group.add(shoulderMesh);

    // 2. Delicate twinkling starlight motes ("点点微光") scattered across the distant mountainside!
    const count = 130;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const delays = new Float32Array(count);

    const cGold = new THREE.Color('#ffe8a6');
    const cPearl = new THREE.Color('#fff4e4');
    const cRose = new THREE.Color('#ffb0d8');
    const cCyan = new THREE.Color('#7cf5eb');
    const tmpCol = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Cluster denser near the glowing summit (-15.0, 3.65, -33.2), sprinkling organically down the slope
      const spread = Math.pow(Math.random(), 1.35);
      const ang = Math.random() * Math.PI * 2;
      const rx = spread * 4.8;
      const ry = (Math.random() - 0.52) * 2.4 * (1.0 - spread * 0.35);
      positions[i * 3] = this.beaconWorldPos.x + Math.cos(ang) * rx;
      positions[i * 3 + 1] = Math.max(1.25, this.beaconWorldPos.y + ry - spread * 0.85);
      positions[i * 3 + 2] = this.beaconWorldPos.z + Math.sin(ang) * (rx * 0.35);

      const pick = Math.random();
      if (pick < 0.48) tmpCol.copy(cGold);
      else if (pick < 0.72) tmpCol.copy(cPearl);
      else if (pick < 0.88) tmpCol.copy(cRose);
      else tmpCol.copy(cCyan);

      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;

      sizes[i] = i < 18 ? 2.4 + Math.random() * 1.8 : 0.95 + Math.random() * 1.45;
      phases[i] = Math.random() * Math.PI * 2;
      delays[i] = spread * 0.58 + Math.random() * 0.14;
    }

    const motesGeo = new THREE.BufferGeometry();
    motesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    motesGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    motesGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    motesGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    motesGeo.setAttribute('aDelay', new THREE.BufferAttribute(delays, 1));

    this.motesMat = new THREE.ShaderMaterial({
      vertexShader: mountainMotesVertexShader,
      fragmentShader: mountainMotesFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uReveal: { value: 0 },
        uHover: { value: 0 },
      },
    });
    const motesPoints = new THREE.Points(motesGeo, this.motesMat);
    motesPoints.frustumCulled = false;
    motesPoints.renderOrder = 3;
    this.group.add(motesPoints);

    // 3. Soft breathing starlight beacon flare + subtle interactive sonar ring at the summit
    this.haloMat = new THREE.ShaderMaterial({
      vertexShader: beaconHaloVertexShader,
      fragmentShader: beaconHaloFragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uReveal: { value: 0 },
        uHover: { value: 0 },
      },
    });
    this.haloPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 5.8), this.haloMat);
    this.haloPlane.position.copy(this.beaconWorldPos);
    this.haloPlane.renderOrder = 4;
    this.group.add(this.haloPlane);

    // 4. Generous invisible click/hover hit sphere on the distant mountain glow
    this.hitTarget = new THREE.Mesh(
      new THREE.SphereGeometry(4.4, 14, 14),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.hitTarget.position.copy(this.beaconWorldPos);
    this.group.add(this.hitTarget);
  }

  public setPixelRatio(pr: number): void {
    this.motesMat.uniforms.uPixelRatio.value = pr;
  }

  /** Softly awakens the twinkling starlight motes on the distant mountainside! */
  public ignite(): void {
    this.isInteractive = true;
    const proxy = { v: this.reveal };
    gsap.to(proxy, {
      v: 1.0,
      duration: 2.4,
      ease: 'power2.out',
      onUpdate: () => {
        this.reveal = proxy.v;
      },
    });
  }

  public getScreenPosition(camera: THREE.Camera): { x: number; y: number } | null {
    if (!this.isInteractive || this.reveal < 0.25) return null;
    const wp = this.beaconWorldPos.clone().project(camera);
    if (wp.z > 1) return null;
    return {
      x: (wp.x * 0.5 + 0.5) * window.innerWidth,
      y: (-wp.y * 0.5 + 0.5) * window.innerHeight,
    };
  }

  public update(elapsedTime: number, camera: THREE.Camera, isHovered: boolean): void {
    this.hoverAmount += ((isHovered && this.isInteractive ? 1 : 0) - this.hoverAmount) * 0.14;
    this.motesMat.uniforms.uTime.value = elapsedTime;
    this.motesMat.uniforms.uReveal.value = this.reveal;
    this.motesMat.uniforms.uHover.value = this.hoverAmount;

    this.haloMat.uniforms.uTime.value = elapsedTime;
    this.haloMat.uniforms.uReveal.value = this.reveal;
    this.haloMat.uniforms.uHover.value = this.hoverAmount;
    this.haloPlane.lookAt(camera.position);
  }
}
