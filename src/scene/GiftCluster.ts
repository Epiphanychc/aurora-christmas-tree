import * as THREE from 'three';

interface GiftSpec {
  x: number;
  y: number;
  z: number;
  rotY: number;
  shape: 'box' | 'hatbox';
  w: number;
  h: number;
  d: number;
  bodyColor: string;
  ribbonColor: string;
  sheenColor: string;
}

/**
 * Couture Luxury Christmas Gift Cluster (15 varied boutique parcels in 3 harmonious 120° clusters):
 * - Zero translucent neon plastic! Uses rich matte-velvet PBR MeshPhysicalMaterial (sheen + subtle roughness)
 *   paired with high-gloss brushed champagne-gold & silver satin ribbons, separate overhanging lids,
 *   sculpted 4-loop boutique bows with draped ribbon tails.
 * - Arranged in 3 balanced luxury clusters framing the tree base from every angle (clear of bottom HUD).
 */
export class GiftCluster {
  public readonly group = new THREE.Group();
  private readonly materials: THREE.MeshPhysicalMaterial[] = [];

  constructor(envMap: THREE.Texture) {
    const specs: GiftSpec[] = [
      // Cluster 1: Front-Left couture corner (framed cleanly left of the snowy clearing stage)
      { x: -3.35, y: 0.0, z: 0.95, rotY: 0.36, shape: 'box',    w: 0.88, h: 0.62, d: 0.82, bodyColor: '#3a142a', ribbonColor: '#ecd094', sheenColor: '#a84478' },
      { x: -3.32, y: 0.64, z: 0.92, rotY: 0.12, shape: 'box',   w: 0.52, h: 0.36, d: 0.50, bodyColor: '#bfb6ce', ribbonColor: '#c98ca7', sheenColor: '#f5eefc' },
      { x: -2.62, y: 0.0, z: 1.42, rotY: -0.25, shape: 'hatbox', w: 0.62, h: 0.44, d: 0.62, bodyColor: '#15203d', ribbonColor: '#f2d99f', sheenColor: '#4c75c4' },
      { x: -3.95, y: 0.0, z: 0.25, rotY: 0.62, shape: 'box',    w: 0.68, h: 0.78, d: 0.66, bodyColor: '#123a40', ribbonColor: '#e8d4a6', sheenColor: '#4bc0b8' },
      { x: -2.68, y: 0.0, z: 0.22, rotY: 0.85, shape: 'box',    w: 0.54, h: 0.32, d: 0.46, bodyColor: '#2d1c48', ribbonColor: '#e6e8f4', sheenColor: '#8d64d4' },

      // Cluster 2: Front-Right couture corner (widened outward so Boy, Girl & Reindeer have a wide unobstructed snow stage!)
      { x: 3.45, y: 0.0, z: 0.82, rotY: -0.42, shape: 'box',    w: 0.82, h: 0.56, d: 0.78, bodyColor: '#142340', ribbonColor: '#f0d49a', sheenColor: '#5688d6' },
      { x: 3.48, y: 0.58, z: 0.80, rotY: -0.15, shape: 'hatbox', w: 0.46, h: 0.32, d: 0.46, bodyColor: '#441630', ribbonColor: '#f5dfad', sheenColor: '#c45288' },
      { x: 2.88, y: 0.0, z: 1.25, rotY: 0.28, shape: 'box',     w: 0.58, h: 0.34, d: 0.54, bodyColor: '#bfb6ce', ribbonColor: '#d9b775', sheenColor: '#f5eefc' },
      { x: 4.05, y: 0.0, z: 0.08, rotY: -0.70, shape: 'box',    w: 0.64, h: 0.70, d: 0.60, bodyColor: '#2b1944', ribbonColor: '#ebd098', sheenColor: '#986ae0' },
      { x: 2.85, y: 0.0, z: 0.05, rotY: -0.20, shape: 'box',    w: 0.48, h: 0.30, d: 0.44, bodyColor: '#133d42', ribbonColor: '#f5b8d4', sheenColor: '#5eead4' },

      // Cluster 3: Rear couture corner (completes 360° luxury base silhouette)
      { x: 1.85, y: 0.0, z: -2.45, rotY: 0.48, shape: 'box',    w: 0.86, h: 0.60, d: 0.80, bodyColor: '#3f132c', ribbonColor: '#f2d99f', sheenColor: '#c44b86' },
      { x: 1.82, y: 0.62, z: -2.42, rotY: 0.18, shape: 'hatbox', w: 0.50, h: 0.36, d: 0.50, bodyColor: '#c2b9d1', ribbonColor: '#d4a668', sheenColor: '#f5eefc' },
      { x: 2.68, y: 0.0, z: -1.95, rotY: -0.32, shape: 'box',    w: 0.62, h: 0.76, d: 0.60, bodyColor: '#113b40', ribbonColor: '#f0d8a8', sheenColor: '#52c8be' },
      { x: 0.92, y: 0.0, z: -2.85, rotY: 0.75, shape: 'hatbox', w: 0.66, h: 0.46, d: 0.66, bodyColor: '#1a2548', ribbonColor: '#f5c2dc', sheenColor: '#6b94e0' },
      { x: -1.35, y: 0.0, z: -2.68, rotY: -0.55, shape: 'box',   w: 0.74, h: 0.52, d: 0.68, bodyColor: '#2e1a4a', ribbonColor: '#f0d49a', sheenColor: '#9d6ee6' },
    ];

    specs.forEach((s) => this.buildGift(s, envMap));
  }

  private buildGift(spec: GiftSpec, envMap: THREE.Texture): void {
    const pivot = new THREE.Group();
    pivot.position.set(spec.x, spec.y, spec.z);
    pivot.rotation.y = spec.rotY;

    // Rich couture matte-velvet wrapping paper with subtle fabric sheen & soft ambient bounce
    const velvetMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(spec.bodyColor),
      emissive: new THREE.Color(spec.bodyColor),
      emissiveIntensity: 0.12,
      roughness: 0.78,
      metalness: 0.03,
      sheen: 0.75,
      sheenRoughness: 0.52,
      sheenColor: new THREE.Color(spec.sheenColor),
      envMap,
      envMapIntensity: 0.65,
      transparent: true,
      opacity: 0,
    });

    // High-gloss brushed metallic satin ribbon
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(spec.ribbonColor),
      emissive: new THREE.Color(spec.ribbonColor),
      emissiveIntensity: 0.24,
      roughness: 0.20,
      metalness: 0.88,
      clearcoat: 0.65,
      clearcoatRoughness: 0.16,
      envMap,
      envMapIntensity: 2.1,
      transparent: true,
      opacity: 0,
    });

    this.materials.push(velvetMat, ribbonMat);

    const lidH = Math.min(0.11, spec.h * 0.24);
    const bodyH = spec.h - lidH * 0.55;
    const ribW = Math.max(0.045, Math.min(spec.w, spec.d) * 0.11);

    if (spec.shape === 'hatbox') {
      const r = spec.w * 0.5;
      // Cylindrical Parisian hatbox body + separate overhanging lid
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bodyH, 32), velvetMat);
      body.position.y = bodyH * 0.5;
      pivot.add(body);

      const lid = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.022, r + 0.022, lidH, 32), velvetMat);
      lid.position.y = spec.h - lidH * 0.5;
      pivot.add(lid);

      // Sleek gold rim trim around the lid lip
      const rimTrim = new THREE.Mesh(new THREE.TorusGeometry(r + 0.023, 0.008, 10, 36), ribbonMat);
      rimTrim.rotation.x = Math.PI / 2;
      rimTrim.position.y = spec.h - lidH + 0.012;
      pivot.add(rimTrim);

      // Cross satin ribbons wrapping over cylinder
      const rib1 = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.055, spec.h + 0.014, ribW), ribbonMat);
      rib1.position.y = spec.h * 0.5;
      const rib2 = new THREE.Mesh(new THREE.BoxGeometry(ribW, spec.h + 0.014, spec.w + 0.055), ribbonMat);
      rib2.position.y = spec.h * 0.5;
      pivot.add(rib1, rib2);
    } else {
      // Rectangular couture gift box + separate overhanging lid with shadow reveal
      const body = new THREE.Mesh(new THREE.BoxGeometry(spec.w, bodyH, spec.d), velvetMat);
      body.position.y = bodyH * 0.5;
      pivot.add(body);

      const lid = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.036, lidH, spec.d + 0.036), velvetMat);
      lid.position.y = spec.h - lidH * 0.5;
      pivot.add(lid);

      // Crisp cross satin ribbons
      const ribX = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.048, spec.h + 0.014, ribW), ribbonMat);
      ribX.position.y = spec.h * 0.5;
      const ribZ = new THREE.Mesh(new THREE.BoxGeometry(ribW, spec.h + 0.014, spec.d + 0.048), ribbonMat);
      ribZ.position.y = spec.h * 0.5;
      pivot.add(ribX, ribZ);
    }

    // Sculpted 4-loop boutique satin bow + center knot + two draped ribbon tails
    const bowGroup = new THREE.Group();
    bowGroup.position.y = spec.h + 0.01;
    const bowRadius = Math.max(0.065, Math.min(spec.w, spec.d) * 0.14);
    const loopGeo = new THREE.TorusGeometry(bowRadius, ribW * 0.28, 12, 24);
    loopGeo.scale(1.25, 0.72, 0.65);

    const angles = [0.25, Math.PI - 0.25, Math.PI * 0.5 + 0.25, -Math.PI * 0.5 - 0.25];
    angles.forEach((ang, idx) => {
      const loop = new THREE.Mesh(loopGeo, ribbonMat);
      const dist = bowRadius * 0.85;
      loop.position.set(Math.cos(ang) * dist, bowRadius * 0.45, Math.sin(ang) * dist);
      loop.rotation.y = -ang;
      loop.rotation.z = idx < 2 ? 0.35 : 0.28;
      bowGroup.add(loop);
    });

    const knot = new THREE.Mesh(new THREE.SphereGeometry(ribW * 0.52, 14, 14), ribbonMat);
    knot.position.y = ribW * 0.38;
    bowGroup.add(knot);

    // Two delicate draped ribbon tails resting softly on the lid
    const tailGeo = new THREE.BoxGeometry(bowRadius * 1.45, 0.008, ribW * 0.75);
    const tail1 = new THREE.Mesh(tailGeo, ribbonMat);
    tail1.position.set(bowRadius * 0.85, 0.012, bowRadius * 0.45);
    tail1.rotation.y = -0.45;
    const tail2 = new THREE.Mesh(tailGeo, ribbonMat);
    tail2.position.set(-bowRadius * 0.8, 0.012, bowRadius * 0.55);
    tail2.rotation.y = 0.55;
    bowGroup.add(tail1, tail2);

    pivot.add(bowGroup);
    this.group.add(pivot);
  }

  public update(_delta: number, growTime: number, morph: number): void {
    // Keep luxury gift clusters grounded in world space around left/right/rear so the front snow clearing stays open!
    const visibility =
      THREE.MathUtils.smoothstep(growTime, 0.70, 0.96) *
      (1.0 - THREE.MathUtils.smoothstep(morph, 0.0, 0.32));

    this.group.visible = visibility > 0.01;
    if (!this.group.visible) return;

    this.materials.forEach((m) => {
      m.opacity = visibility;
      // Only use transparent blending during fade; when fully opaque, write cleanly to depth buffer so foreground characters never get occluded!
      const shouldBeTransparent = visibility < 0.985;
      if (m.transparent !== shouldBeTransparent) {
        m.transparent = shouldBeTransparent;
        m.depthWrite = !shouldBeTransparent;
        m.needsUpdate = true;
      }
    });
  }
}
