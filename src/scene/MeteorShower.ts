import * as THREE from 'three';

interface Meteor {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  head: THREE.Vector3;
  velocity: THREE.Vector3;
  tailLength: number;
  width: number;
  age: number;
  life: number;
  active: boolean;
}

const meteorVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const meteorFragmentShader = /* glsl */ `
  uniform vec3 uColorHead;
  uniform vec3 uColorTail;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    // vUv.x: 0.0 at tail end -> 1.0 at bright meteor head
    // vUv.y: 0.0 .. 1.0 across ribbon width (0.5 is centerline)
    float along = clamp(vUv.x, 0.0, 1.0);
    float across = abs(vUv.y - 0.5) * 2.0; // 0 at center, 1 at edge

    // Taper width gracefully from sleek pinpoint head into whisper-thin tail
    float widthProfile = mix(0.18, 1.0, pow(max(along, 0.0001), 0.75));
    float radial = smoothstep(widthProfile, 0.0, across);

    // Safe pow() clamp eliminates NaN poisoning in UnrealBloomPass!
    float tailFalloff = pow(max(along, 0.0001), 2.4);
    float headCore = exp(-pow((along - 0.96) * 14.0, 2.0)) * exp(-across * across * 10.0);

    vec3 col = mix(uColorTail, uColorHead, pow(max(along, 0.0001), 1.3));
    col += vec3(1.0, 0.98, 0.96) * headCore * 0.85;

    float alpha = (radial * tailFalloff * 0.82 + headCore * 0.95) * clamp(uOpacity, 0.0, 1.0);
    // Keep peak luminance bounded so Bloom stays silky and NEVER flashes or turns black
    gl_FragColor = vec4(min(col * (0.95 + headCore * 0.55), vec3(2.2)), clamp(alpha, 0.0, 1.0));
  }
`;

/**
 * Cinema-grade camera-facing tapered ribbon meteors.
 * Eliminates THREE.Line aliasing and NaN Bloom black-screen glitches completely.
 */
export class MeteorShower {
  public readonly group = new THREE.Group();
  private readonly meteors: Meteor[] = [];
  private showerIntensity = 0;
  private showerTimer = 0;
  private finaleDirectedMode = false;
  private ambientTimer = 1.6;
  private windowScenicMode = false;

  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpToCam = new THREE.Vector3();
  private readonly tmpSide = new THREE.Vector3();
  private readonly tmpMid = new THREE.Vector3();
  private readonly tmpTail = new THREE.Vector3();

  constructor(poolSize = 24) {
    const palette: Array<[string, string]> = [
      ['#fff9ed', '#5eead4'],
      ['#fff5f8', '#f472b6'],
      ['#f5f3ff', '#c084fc'],
      ['#fef3c7', '#60a5fa'],
    ];

    for (let i = 0; i < poolSize; i++) {
      // Single sleek quad (2 triangles, 4 vertices) updated cleanly per active meteor
      const positions = new Float32Array(4 * 3);
      const uvs = new Float32Array([
        0, 0, // tail bottom
        0, 1, // tail top
        1, 0, // head bottom
        1, 1, // head top
      ]);
      const indices = [0, 2, 1, 1, 2, 3];

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(indices);

      const [headHex, tailHex] = palette[i % palette.length];
      const mat = new THREE.ShaderMaterial({
        vertexShader: meteorVertexShader,
        fragmentShader: meteorFragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColorHead: { value: new THREE.Color(headHex) },
          uColorTail: { value: new THREE.Color(tailHex) },
          uOpacity: { value: 0 },
        },
      });

      const mesh = new THREE.Mesh(geo, mat);
      // Keep visible = true with opacity 0 initially so renderer.compile() pre-compiles shader with zero stall!
      mesh.visible = true;
      mesh.frustumCulled = false;
      this.group.add(mesh);

      this.meteors.push({
        mesh,
        material: mat,
        head: new THREE.Vector3(0, -100, 0),
        velocity: new THREE.Vector3(-1, -0.5, 0),
        tailLength: 5.5,
        width: 0.14,
        age: 0,
        life: 1.2,
        active: false,
      });
    }
  }

  /** Enable more frequent scenic shooting stars right across the arched window view during Act 1 */
  public setWindowScenicMode(enabled: boolean): void {
    this.windowScenicMode = enabled;
    if (enabled) {
      this.ambientTimer = 0.45;
      // Immediately launch one scenic shooting star so Act 1 greets her with motion right away
      this.spawnMeteor('window');
    }
  }

  /** Trigger a dramatic aurora meteor shower across the sky (e.g. 9/9 finale) */
  public triggerGrandShower(durationSeconds = 18, directedToMountain = false): void {
    this.showerIntensity = durationSeconds;
    this.finaleDirectedMode = directedToMountain;
    for (let i = 0; i < 6; i++) {
      this.spawnMeteor('shower');
    }
  }

  private spawnMeteor(mode: 'window' | 'ambient' | 'shower'): void {
    const meteor = this.meteors.find((m) => !m.active);
    if (!meteor) return;

    // Unified realistic astronomical radiant: ALL meteors streak gracefully from Upper-Right -> Lower-Left
    if (mode === 'window') {
      const x = 4.5 + Math.random() * 8.5;
      const y = 12.5 + Math.random() * 7.5;
      const z = -18 - Math.random() * 14;
      meteor.head.set(x, y, z);

      const speed = 11.5 + Math.random() * 5.0;
      meteor.velocity
        .set(-(0.92 + Math.random() * 0.10), -(0.46 + Math.random() * 0.08), (Math.random() - 0.5) * 0.06)
        .normalize()
        .multiplyScalar(speed);
      meteor.tailLength = 5.6 + Math.random() * 3.2;
      meteor.width = 0.15 + Math.random() * 0.05;
      meteor.life = 1.15 + Math.random() * 0.65;
    } else if (mode === 'shower' && this.finaleDirectedMode) {
      // Directed finale meteor shower: arcs gracefully from Upper-Center/Right down toward the distant left mountain peak (-15, 3.6, -33)!
      const x = -4 + Math.random() * 28;
      const y = 14.5 + Math.random() * 11.5;
      const z = -22 - Math.random() * 16;
      meteor.head.set(x, y, z);

      const speed = 15.5 + Math.random() * 7.5;
      meteor.velocity
        .set(-(0.86 + Math.random() * 0.10), -(0.52 + Math.random() * 0.08), -0.18 + (Math.random() - 0.5) * 0.06)
        .normalize()
        .multiplyScalar(speed);
      meteor.tailLength = 6.8 + Math.random() * 4.4;
      meteor.width = 0.17 + Math.random() * 0.07;
      meteor.life = 1.15 + Math.random() * 0.75;
    } else {
      const isShower = mode === 'shower';
      // Spawn across the upper-right sky arc so all streaks glide cleanly Upper-Right -> Lower-Left
      const x = -2 + Math.random() * 34;
      const y = 14.5 + Math.random() * 13.5;
      const z = -14 - Math.random() * 22;
      meteor.head.set(x, y, z);

      const speed = isShower ? 17 + Math.random() * 9 : 14 + Math.random() * 6;
      meteor.velocity
        .set(-(0.92 + Math.random() * 0.10), -(0.46 + Math.random() * 0.08), (Math.random() - 0.5) * 0.08)
        .normalize()
        .multiplyScalar(speed);
      meteor.tailLength = isShower ? 6.4 + Math.random() * 4.2 : 4.8 + Math.random() * 2.6;
      meteor.width = isShower ? 0.16 + Math.random() * 0.07 : 0.13 + Math.random() * 0.05;
      meteor.life = 1.0 + Math.random() * 0.85;
    }

    meteor.age = 0;
    meteor.active = true;
    meteor.mesh.visible = true;
  }

  public update(delta: number, camera: THREE.Camera, isTreeVisible: boolean): void {
    if (this.showerIntensity > 0) {
      this.showerIntensity = Math.max(0, this.showerIntensity - delta);
      this.showerTimer -= delta;
      if (this.showerTimer <= 0) {
        this.spawnMeteor('shower');
        this.showerTimer = 0.16 + Math.random() * 0.22;
      }
    } else if (this.windowScenicMode) {
      this.ambientTimer -= delta;
      if (this.ambientTimer <= 0) {
        this.spawnMeteor('window');
        this.ambientTimer = 1.15 + Math.random() * 1.15;
      }
    } else if (isTreeVisible) {
      this.ambientTimer -= delta;
      if (this.ambientTimer <= 0) {
        this.spawnMeteor('ambient');
        this.ambientTimer = 5.5 + Math.random() * 5.0;
      }
    }

    for (const m of this.meteors) {
      if (!m.active) {
        if (m.material.uniforms.uOpacity.value !== 0) {
          m.material.uniforms.uOpacity.value = 0;
        }
        continue;
      }

      m.age += delta;
      if (m.age >= m.life) {
        m.active = false;
        m.material.uniforms.uOpacity.value = 0;
        continue;
      }

      m.head.addScaledVector(m.velocity, delta);
      this.tmpDir.copy(m.velocity).normalize();
      this.tmpTail.copy(m.head).addScaledVector(this.tmpDir, -m.tailLength);
      this.tmpMid.copy(m.head).add(this.tmpTail).multiplyScalar(0.5);

      // Compute billboard side vector perpendicular to both meteor path and view direction
      this.tmpToCam.copy(camera.position).sub(this.tmpMid);
      if (this.tmpToCam.lengthSq() < 1e-4) this.tmpToCam.set(0, 0, 1);
      else this.tmpToCam.normalize();

      this.tmpSide.crossVectors(this.tmpDir, this.tmpToCam);
      if (this.tmpSide.lengthSq() < 1e-5) this.tmpSide.set(0, 1, 0);
      else this.tmpSide.normalize();
      this.tmpSide.multiplyScalar(m.width);

      const posAttr = m.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
      // 0: tail bottom, 1: tail top, 2: head bottom, 3: head top
      posAttr.setXYZ(0, this.tmpTail.x - this.tmpSide.x, this.tmpTail.y - this.tmpSide.y, this.tmpTail.z - this.tmpSide.z);
      posAttr.setXYZ(1, this.tmpTail.x + this.tmpSide.x, this.tmpTail.y + this.tmpSide.y, this.tmpTail.z + this.tmpSide.z);
      posAttr.setXYZ(2, this.tmpHeadX(m) - this.tmpSide.x, this.tmpHeadY(m) - this.tmpSide.y, this.tmpHeadZ(m) - this.tmpSide.z);
      posAttr.setXYZ(3, this.tmpHeadX(m) + this.tmpSide.x, this.tmpHeadY(m) + this.tmpSide.y, this.tmpHeadZ(m) + this.tmpSide.z);
      posAttr.needsUpdate = true;

      const t = m.age / m.life;
      const fadeIn = THREE.MathUtils.smoothstep(t, 0, 0.14);
      const fadeOut = 1.0 - THREE.MathUtils.smoothstep(t, 0.56, 1.0);
      m.material.uniforms.uOpacity.value = fadeIn * fadeOut;
    }
  }

  private tmpHeadX(m: Meteor): number {
    return m.head.x;
  }
  private tmpHeadY(m: Meteor): number {
    return m.head.y;
  }
  private tmpHeadZ(m: Meteor): number {
    return m.head.z;
  }
}
