import * as THREE from 'three';
import type { AudioMetrics } from '../audio/AudioEngine';

const treeParticleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uGrowTime;     // 0..1 across calm upward tree illumination
  uniform float uGiftMorph;    // 0 -> 1 Tree weaves into Giant Couture Christmas Gift Box
  uniform float uHeartMorph;   // 0 -> 1 Untied Gift Box releases leaping 3D Pulsating Aurora Heart
  uniform float uRibbonUntie;  // 0 -> 1 Champagne-gold ribbons & bow loosen and uncoil outward!
  uniform float uGiftHover;    // 0 -> 1 gentle warm shimmer when hovering the Giant Gift Box
  uniform float uMorphDir;     // 1.0 forward, -1.0 returning to Tree
  uniform float uBass;
  uniform float uMid;
  uniform float uTreble;
  uniform float uBeatPulse;
  uniform float uPixelRatio;

  attribute vec3 aTreePos;
  attribute vec3 aGiftPos;
  attribute vec3 aHeartPos;
  attribute vec3 aHeartNormal;
  attribute vec3 aTreeColor;
  attribute vec3 aGiftColor;
  attribute vec3 aHeartColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTierNorm;      // 0 bottom -> 1 crown
  attribute float aBranchOut;     // 0 trunk -> 1 outer branch tip
  attribute float aGiftPart;      // 0 = box base walls, 1 = overhanging lid, 2 = satin ribbons + 4-loop bow!
  attribute float aKind;          // 0 spruce needle, 1 champagne garland, 2 aurora wisp, 3 inner ember

  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;

  mat2 rot2D(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float isGarland = step(0.5, aKind) * step(aKind, 1.5);
    float isWisp    = step(1.5, aKind) * step(aKind, 2.5);
    float isLid     = step(0.5, aGiftPart) * step(aGiftPart, 1.5);
    float isRibbon  = step(1.5, aGiftPart);

    // Shared exact lub-dub heartbeat clock (drives BOTH the trapped heart thumping inside the gift box AND the freed beating heart!)
    float hbPhase = fract(uTime * 0.82);
    float dLub = (hbPhase - 0.12) * 14.0;
    float dDub = (hbPhase - 0.28) * 16.0;
    float lub = exp(-(dLub * dLub));
    float dub = exp(-(dDub * dDub)) * 0.64;
    float beatWave = lub + dub;

    // =========================================================================
    // 1. SERENE IN-PLACE RISING LIGHT ILLUMINATION (Tree Mode)
    // =========================================================================
    float riseFront = smoothstep(0.02, 0.68, uGrowTime);
    float tierLight = smoothstep(aTierNorm * 0.76, aTierNorm * 0.76 + 0.24, riseFront);
    float calmEase = tierLight * tierLight * (3.0 - 2.0 * tierLight);

    vec3 grownTreePos = aTreePos;
    grownTreePos.xz *= mix(0.88, 1.0, calmEase);
    grownTreePos.y -= (1.0 - calmEase) * 0.18;

    float growthAlpha = calmEase;
    float bloomFlash = sin(calmEase * 3.14159265) * 0.35;

    if (isGarland > 0.5) {
      float cascadeFront = smoothstep(0.62, 0.96, uGrowTime);
      float invTier = 1.0 - aTierNorm;
      float gLocal = smoothstep(invTier * 0.74, invTier * 0.74 + 0.26, cascadeFront);
      growthAlpha = gLocal;
      bloomFlash = sin(gLocal * 3.14159265) * 0.45;
    }

    float treeBreath = 1.0 + uBass * 0.032 + 0.008 * sin(uTime * 1.5 + aTreePos.y * 0.6);
    grownTreePos.xz *= treeBreath;
    if (isWisp > 0.5) {
      float flowAngle = uTime * 0.20 + aPhase * 0.25;
      grownTreePos.xz = rot2D(flowAngle) * grownTreePos.xz;
      grownTreePos.y += sin(uTime * 1.3 + aPhase) * 0.12;
    } else {
      grownTreePos.x += sin(uTime * 0.75 + aPhase) * 0.016;
      grownTreePos.z += cos(uTime * 0.72 + aPhase) * 0.016;
    }

    // =========================================================================
    // 2. MONUMENTAL 3D GIANT GIFT BOX — WITH LIVING HEARTBEAT THUMPING THE LID FROM INSIDE!
    // =========================================================================
    vec3 animatedGiftPos = aGiftPos;
    float boxAlive = smoothstep(0.70, 1.0, uGiftMorph) * (1.0 - smoothstep(0.0, 0.45, uHeartMorph));

    // When closed, the hidden beating heart THUMPS upward against the lid & top bow ONLY!
    // Vertical ribbons along the 4 lower box walls stay firmly anchored to the box bottom (zero floating ribbons!).
    float thump = beatWave * boxAlive * (1.0 - uRibbonUntie * 0.85);
    float upperWallFactor = smoothstep(1.2, 4.1, aGiftPos.y);
    animatedGiftPos.xz *= (1.0 + thump * 0.045 * upperWallFactor + uGiftHover * 0.024);

    // Only particles on the overhanging lid, top-lid ribbon, and bow (y >= 3.86) bump upward with the lid!
    float onLidOrBow = max(isLid, isRibbon * smoothstep(3.82, 3.98, aGiftPos.y));
    if (onLidOrBow > 0.01) {
      float lidThump = thump * onLidOrBow;
      animatedGiftPos.y += lidThump * 0.32;
      vec3 lidRel = animatedGiftPos - vec3(0.0, 4.35, 0.0);
      float wobble = lidThump * 0.060 * sin(uTime * 2.1);
      lidRel.xy = rot2D(wobble) * lidRel.xy;
      lidRel.yz = rot2D(lidThump * 0.042) * lidRel.yz;
      animatedGiftPos = vec3(0.0, 4.35, 0.0) + lidRel;
    }

    // UNWRAPPING BEAT: Champagne-gold ribbons & bow loosen, untie, and uncoil gracefully outward (NO clunky tilted lid!)
    float ribbonFade = 1.0;
    if (uRibbonUntie > 0.001) {
      float ru = uRibbonUntie * uRibbonUntie * (3.0 - 2.0 * uRibbonUntie);
      if (isRibbon > 0.5) {
        // Ribbons & 4-loop bow loosen radially, uncoil in a silky counter-rotating spiral, and float gracefully free!
        vec3 ribCenter = vec3(0.0, 3.8, 0.0);
        vec3 relR = animatedGiftPos - ribCenter;
        float heightBias = clamp((animatedGiftPos.y - 0.7) / 4.8, 0.0, 1.0);
        relR.xz = rot2D(ru * (1.85 + heightBias * 1.15)) * relR.xz;
        relR.xz *= (1.0 + ru * (0.48 + heightBias * 0.55));
        relR.y += ru * (0.55 + heightBias * 1.65) + sin(ru * 3.14159 + aPhase) * 0.25;
        animatedGiftPos = ribCenter + relR;
        ribbonFade = 1.0 - smoothstep(0.55, 1.0, ru) * 0.45;
      } else if (isLid > 0.5) {
        // Lid parts softly upward & slightly outward as the tied ribbon loosens (clean weightless release!)
        animatedGiftPos.y += ru * 0.95;
        animatedGiftPos.xz *= (1.0 + ru * 0.14);
        ribbonFade = 1.0 - smoothstep(0.60, 1.0, ru) * 0.30;
      }
    }

    // =========================================================================
    // 3. SCULPTED 3D PULSATING AURORA HEART (Leaps buoyantly out of the untied gift box!)
    // =========================================================================
    vec3 heartCenter = vec3(0.0, 5.20, 0.0);
    vec3 heartOffset = aHeartPos - heartCenter;
    float heartbeat = 1.0 + beatWave * 0.072 + uBass * 0.062 + uBeatPulse * 0.038;
    vec3 animatedHeartPos = heartCenter + heartOffset * heartbeat;
    animatedHeartPos.y += sin(uTime * 1.0) * 0.08;

    // =========================================================================
    // 4. LAYERED 3-STAGE SILK CHOREOGRAPHY (Rhythmic, Alive, ZERO Monotony & ZERO Stutter!)
    // =========================================================================
    // Distinct part-based timing: ribbons lead first into golden satin streams, walls weave cleanly, lid crowns!
    float giftPartDelay = (isRibbon > 0.5) ? 0.0 : ((isLid > 0.5) ? 0.14 : (aTierNorm * 0.20));
    float giftWaveDelay = (uMorphDir > 0.0) ? (giftPartDelay + fract(aPhase * 0.37) * 0.05) : ((1.0 - aTierNorm) * 0.20);
    float localGift = clamp(uGiftMorph * 1.28 - giftWaveDelay, 0.0, 1.0);
    float gEase = localGift * localGift * (3.0 - 2.0 * localGift);

    // Heart leap timing: inner box core leaps upward first, then ribbons/walls swirl smoothly to complete the heart!
    float heartDelay = (uMorphDir > 0.0)
      ? ((isRibbon > 0.5 ? 0.16 : aTierNorm * 0.18) + fract(aPhase * 0.41) * 0.06)
      : ((1.0 - aTierNorm) * 0.22 + fract(aPhase * 0.41) * 0.06);
    float localHeart = clamp(uHeartMorph * 1.28 - heartDelay, 0.0, 1.0);
    float hEase = localHeart * localHeart * (3.0 - 2.0 * localHeart);

    vec3 basePos = mix(grownTreePos, animatedGiftPos, gEase);
    vec3 pos = mix(basePos, animatedHeartPos, hEase);

    // 4a. Silky layered ribbon-weave swirl during Tree -> Gift Box (with slight vertical grace)
    float midGift = sin(gEase * 3.14159265);
    if (midGift > 0.002 && uHeartMorph < 0.01) {
      vec3 pivot = vec3(0.0, 4.2, 0.0);
      vec3 rel = pos - pivot;
      float swirlDir = (isRibbon > 0.5) ? -1.15 : 0.72;
      rel.xz = rot2D(midGift * swirlDir * uMorphDir) * rel.xz;
      rel.y += midGift * (isRibbon > 0.5 ? 0.55 : 0.18);
      pos = pivot + rel;
    }

    // 4b. BUOYANT HEART LEAP ARC out of the untied gift box ("跳动的心跳出来了"!)
    float midHeart = sin(hEase * 3.14159265);
    if (midHeart > 0.002) {
      vec3 pivot = vec3(0.0, 4.6, 0.0);
      vec3 rel = pos - pivot;
      if (uMorphDir > 0.0) {
        // Joyful buoyant upward spring leap out of the opened gift box!
        rel.y += midHeart * 1.65;
        rel.xz = rot2D(midHeart * 0.65) * rel.xz;
        // Subtle joyful pulse expansion at apex of the leap
        rel *= (1.0 + midHeart * 0.08);
      } else {
        // Serene laminar swirl returning to the Christmas Tree
        rel.xz = rot2D(-midHeart * 0.80) * rel.xz;
      }
      pos = pivot + rel;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.5, -mvPos.z);
    float coc = clamp(abs(dist - 14.5) / 10.5, 0.0, 1.0);
    vBokeh = coc * 0.52;

    float twinkleSpeed = mix(2.0, 4.0, isGarland) + fract(aPhase) * 2.2;
    float twinkle = mix(0.78, 0.58, isGarland) + mix(0.22, 0.42, isGarland) * sin(uTime * twinkleSpeed + aPhase * 6.283);
    float trebleSpark = 1.0 + uTreble * 0.28 * isGarland;

    // Fast 60 FPS Fresnel shading (only evaluated when Heart morph is active!)
    float heartFresnel = 0.25;
    if (uHeartMorph > 0.01) {
      vec3 viewNormal = normalize(normalMatrix * aHeartNormal);
      vec3 viewDir = normalize(-mvPos.xyz);
      float invN = 1.0 - clamp(abs(dot(viewNormal, viewDir)), 0.0, 1.0);
      heartFresnel = invN * sqrt(max(invN, 0.0001));
    }
    float heartShading = mix(0.92, 1.90, heartFresnel);

    // Lean fragment footprint during mid-morph keeps frame rate buttery smooth 60 FPS!
    float midAny = max(midGift, midHeart);
    float basePx = aSize * uPixelRatio * (45.0 / dist) * (0.5 + 0.5 * growthAlpha) * trebleSpark;
    float giftSizeBoost = 1.0 + gEase * (1.0 - hEase) * 0.12;
    gl_PointSize = clamp(basePx * giftSizeBoost * (1.0 + vBokeh * 0.42 + bloomFlash * 0.14 - midAny * 0.14), 1.35, 11.5);

    // Warm golden-rose glow leaks out of the lid seam on every internal heartbeat thump!
    float seamLeak = thump * smoothstep(3.3, 4.2, aGiftPos.y) * smoothstep(4.9, 4.1, aGiftPos.y);
    vec3 treeCol = aTreeColor * (1.14 + uMid * 0.22 + bloomFlash * 0.32) * twinkle;
    vec3 giftCol = (aGiftColor * (1.16 + uMid * 0.20 + uGiftHover * 0.22 + thump * 0.28)
                 + vec3(1.0, 0.72, 0.85) * seamLeak * 0.65) * twinkle;
    vec3 heartCol = aHeartColor * heartShading * (1.16 + uMid * 0.25 + beatWave * 0.20) * twinkle;

    vec3 col = mix(mix(treeCol, giftCol, gEase), heartCol, hEase);
    float transitSoften = 1.0 - midAny * 0.16;
    vColor = col * transitSoften;
    vKind = aKind;

    float treeAlpha = (aKind < 0.5) ? 0.38 : (aKind < 1.5 ? 0.68 : (aKind < 2.5 ? 0.32 : 0.24));
    float giftAlpha = mix(0.46, 0.64, max(isLid, isRibbon)) * ribbonFade;
    float heartAlpha = mix(0.38, 0.72, heartFresnel);
    float targetAlpha = mix(mix(treeAlpha, giftAlpha, gEase), heartAlpha, hEase);

    vAlpha = growthAlpha * targetAlpha * (0.80 + 0.20 * twinkle) * (1.0 - vBokeh * 0.20) * transitSoften;
  }
`;

const treeParticleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float pinpoint = exp(-d * d * 42.0);
    float softDisc = smoothstep(0.5, 0.18, d) * 0.55;
    float halo = smoothstep(0.5, 0.0, d) * 0.22;

    float shape = mix(pinpoint * 0.85 + halo, softDisc * 0.72 + pinpoint * 0.25, vBokeh);

    float isFairy = step(0.5, vKind) * step(vKind, 1.5);
    vec3 finalCol = vColor * (0.88 + isFairy * 0.28) + vColor * pinpoint * 0.22;

    gl_FragColor = vec4(min(finalCol, vec3(2.3)), clamp(shape * vAlpha, 0.0, 1.0));
  }
`;

/**
 * HEARTBEAT-SYNCHRONIZED BOTTOM FLOOR RIPPLE HALO SHADER (100% NaN-Safe!)
 * Emits graceful concentric rose-gold / orchid / aurora-cyan light-wave ripples across the floor
 * directly underneath the floating 3D Heart on EVERY SINGLE HEARTBEAT (lub-dub sync with uTime * 0.82)!
 */
const floorRippleVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const floorRippleFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHeartAlpha;
  uniform float uBass;
  varying vec2 vUv;

  void main() {
    if (uHeartAlpha <= 0.003) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = (r > 0.0001) ? atan(p.y, p.x) : 0.0;

    // Exact 1:1 sync with the 3D Heart's lub-dub rhythm (uTime * 0.82)!
    float hbPhase = fract(uTime * 0.82);
    float dLub = (hbPhase - 0.12) * 14.0;
    float dDub = (hbPhase - 0.28) * 16.0;
    float beatGlow = exp(-(dLub * dLub)) + exp(-(dDub * dDub)) * 0.55;

    // Delicate organic wave undulation + subtle uneven azimuth shimmer (couture refinement!)
    float organicWave = 0.012 * sin(ang * 3.0 + uTime * 1.3) + 0.008 * cos(ang * 5.0 - uTime * 1.0);
    float azShimmer = 0.58 + 0.42 * sin(ang * 2.0 - uTime * 0.9 + r * 5.0);

    // ULTRA-FINE, WHISPER-DELICATE SILK WATER RIPPLES (3x thinner & subtler than before!)
    // Wave 0: primary lub ripple expanding 0.04 -> 0.56
    float age0 = fract(hbPhase - 0.12);
    float r0 = 0.04 + pow(max(age0, 0.0001), 0.78) * 0.52 + organicWave * age0;
    float d0 = abs(r - r0);
    float w0Sharp = exp(-(d0 * 78.0) * (d0 * 78.0)) * 0.62;
    float w0Mist  = exp(-(d0 * 24.0) * (d0 * 24.0)) * 0.16;
    float fade0 = smoothstep(0.0, 0.08, age0) * (1.0 - smoothstep(0.55, 1.0, age0));
    float wave0 = (w0Sharp + w0Mist) * fade0 * azShimmer;

    // Wave 1: previous beat continuing softly outward 0.54 -> 0.95
    float age1 = age0 + 1.0;
    float r1 = 0.54 + (age1 - 1.0) * 0.41 + organicWave * 1.2;
    float d1 = abs(r - r1);
    float w1Sharp = exp(-(d1 * 64.0) * (d1 * 64.0)) * 0.36;
    float w1Mist  = exp(-(d1 * 20.0) * (d1 * 20.0)) * 0.10;
    float fade1 = 1.0 - smoothstep(1.05, 1.98, age1);
    float wave1 = (w1Sharp + w1Mist) * fade1 * (0.62 + 0.38 * cos(ang * 3.0 + uTime * 0.7));

    // Wave 2: whisper-thin dub echo ripple trailing gently behind Wave 0
    float ageDub = fract(hbPhase - 0.28);
    float rDub = 0.03 + pow(max(ageDub, 0.0001), 0.80) * 0.42 - organicWave * 0.7 * ageDub;
    float d2 = abs(r - rDub);
    float wDub = exp(-(d2 * 92.0) * (d2 * 92.0)) * 0.34 * smoothstep(0.0, 0.08, ageDub) * (1.0 - smoothstep(0.45, 0.95, ageDub));

    // Restrained, whisper-soft reflection glow directly under the floating heart
    float underPool = exp(-(r * r) * 18.0) * (0.14 + beatGlow * 0.20 + uBass * 0.08);

    vec3 cCoreGold = vec3(1.00, 0.88, 0.82);
    vec3 cRose     = vec3(0.96, 0.48, 0.78);
    vec3 cLavender = vec3(0.76, 0.56, 0.99);
    vec3 cCyan     = vec3(0.36, 0.92, 0.90);

    vec3 radTint = mix(cRose, cLavender, smoothstep(0.18, 0.58, r));
    radTint = mix(radTint, cCyan, smoothstep(0.55, 0.92, r));

    vec3 col = mix(cRose, cCoreGold, 0.48) * underPool;
    col += mix(radTint, cCoreGold, 0.30 * (1.0 - r)) * (wave0 * 0.92 + wDub * 0.72);
    col += radTint * wave1 * 0.78;

    float outerFade = smoothstep(1.0, 0.72, r);
    vec3 finalRgb = col / (1.0 + col * 0.55);
    float alpha = clamp((underPool * 0.65 + wave0 + wave1 + wDub) * outerFade * uHeartAlpha, 0.0, 0.54);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`;

// Metallic crystalline 3D Bethlehem Star shader (bounded HDR, zero whiteout, zero NaN)
const starSculptureVertexShader = /* glsl */ `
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

const starSculptureFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.2);

    vec3 lightDir = normalize(vec3(0.4, 0.8, 0.6));
    float spec = pow(max(dot(reflect(-lightDir, n), v), 0.0001), 28.0);
    float tipDist = clamp(length(vLocalPos) * 1.4, 0.0, 1.0);

    vec3 champagneGold = vec3(0.95, 0.80, 0.52);
    vec3 diamondIce = vec3(0.86, 0.94, 1.0);
    vec3 warmCore = vec3(1.0, 0.92, 0.76);

    vec3 baseCol = mix(warmCore, champagneGold, tipDist * 0.75);
    baseCol = mix(baseCol, diamondIce, fresnel * 0.65);

    float pulse = 0.92 + 0.08 * sin(uTime * 2.8);
    vec3 col = baseCol * (0.72 + 0.22 * ndotv) + vec3(1.0, 0.96, 0.88) * (spec * 0.55 + fresnel * 0.35);
    col *= pulse * (1.0 + uHover * 0.22);

    gl_FragColor = vec4(min(col, vec3(1.35)), clamp(uOpacity, 0.0, 1.0));
  }
`;

const anamorphicFlareVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const anamorphicFlareFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uTreble;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);

    float core = exp(-r * r * 145.0) * 0.72;
    float anamorphicH = exp(-abs(p.y) * 95.0) * exp(-abs(p.x) * 3.8) * 0.65;
    float needleV = exp(-abs(p.x) * 110.0) * exp(-abs(p.y) * 7.5) * 0.48;
    vec2 dp = mat2(0.707, -0.707, 0.707, 0.707) * p;
    float diag = (exp(-abs(dp.y) * 130.0) * exp(-abs(dp.x) * 14.0) +
                  exp(-abs(dp.x) * 130.0) * exp(-abs(dp.y) * 14.0)) * 0.22;

    float shimmer = 0.9 + 0.1 * sin(uTime * 3.2) + uTreble * 0.14 + uHover * 0.2;

    vec3 colCore = vec3(1.0, 0.94, 0.80);
    vec3 colStreak = mix(vec3(0.45, 0.92, 0.88), vec3(0.96, 0.76, 0.52), smoothstep(0.42, 0.04, abs(p.x)));

    vec3 col = colCore * (core + needleV + diag) + colStreak * anamorphicH;
    float alpha = clamp((core + anamorphicH + needleV + diag) * shimmer, 0.0, 0.88) * uOpacity;

    gl_FragColor = vec4(min(col * shimmer * 0.85, vec3(1.5)), alpha);
  }
`;

// Single ascending magic stardust ribbon guiding Act 2 tree illumination
const cometTrailVertexShader = /* glsl */ `
  uniform float uPixelRatio;
  attribute float aTrailFrac;
  attribute float aSize;
  varying float vFrac;
  void main() {
    vFrac = aTrailFrac;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.5, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (56.0 / dist), 1.5, 18.0);
  }
`;

const cometTrailFragmentShader = /* glsl */ `
  uniform vec3 uHeadColor;
  uniform vec3 uTailColor;
  uniform float uOpacity;
  varying float vFrac;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = exp(-d * d * 26.0);
    float fade = pow(max(vFrac, 0.0001), 1.7);
    vec3 col = mix(uTailColor, uHeadColor, vFrac);
    gl_FragColor = vec4(min(col * (0.9 + core * 0.8), vec3(1.8)), core * fade * uOpacity);
  }
`;

function createBethlehemStarGeometry(): THREE.BufferGeometry {
  const vertices: number[] = [];
  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    vertices.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  const addSpike = (dir: THREE.Vector3, length: number, baseHalfWidth: number) => {
    const tip = dir.clone().normalize().multiplyScalar(length);
    const up = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const side1 = new THREE.Vector3().crossVectors(dir, up).normalize().multiplyScalar(baseHalfWidth);
    const side2 = new THREE.Vector3().crossVectors(dir, side1).normalize().multiplyScalar(baseHalfWidth);

    const p0 = side1.clone();
    const p1 = side2.clone();
    const p2 = side1.clone().negate();
    const p3 = side2.clone().negate();

    pushTri(p0, p1, tip);
    pushTri(p1, p2, tip);
    pushTri(p2, p3, tip);
    pushTri(p3, p0, tip);
  };

  addSpike(new THREE.Vector3(0, 1, 0), 0.58, 0.055);
  addSpike(new THREE.Vector3(0, -1, 0), 0.44, 0.052);
  addSpike(new THREE.Vector3(1, 0, 0), 0.42, 0.048);
  addSpike(new THREE.Vector3(-1, 0, 0), 0.42, 0.048);
  addSpike(new THREE.Vector3(0, 0, 1), 0.24, 0.045);
  addSpike(new THREE.Vector3(0, 0, -1), 0.24, 0.045);

  const diagLen = 0.27;
  const diagW = 0.032;
  addSpike(new THREE.Vector3(1, 1, 0), diagLen, diagW);
  addSpike(new THREE.Vector3(-1, 1, 0), diagLen, diagW);
  addSpike(new THREE.Vector3(1, -1, 0), diagLen, diagW);
  addSpike(new THREE.Vector3(-1, -1, 0), diagLen, diagW);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Samples a sculpted, couture 3D GIANT CHRISTMAS GIFT BOX particle position & luxury palette!
 * Returns giftPart: 0 = box base & vertical satin ribbons, 1 = overhanging lid + 4-loop boutique bow!
 */
function sampleGiantGiftBoxPoint(outPos: THREE.Vector3, outColor: THREE.Color): number {
  const cVelvetPlum   = new THREE.Color('#8c2464');
  const cRoseQuartz   = new THREE.Color('#f472b6');
  const cOrchidSilk   = new THREE.Color('#b86bff');
  const cAuroraTeal   = new THREE.Color('#42d9cf');
  const cChampagne    = new THREE.Color('#ffe8ad');
  const cWarmGold     = new THREE.Color('#f7bc62');
  const cPearlWhite   = new THREE.Color('#fff5fb');

  // Dimensions of the monumental sculpted 3D particle gift box (centered at y = 0.7..6.1)
  const baseY = 0.72;
  const halfW = 2.25;
  const boxH  = 3.45; // top of base box = 4.17
  const lidHalfW = 2.44;
  const lidY0 = 3.92;
  const lidH  = 0.76; // top of lid = 4.68
  const ribHalfW = 0.34;

  const r = Math.random();

  // ---- 1. BASE BOX WALLS & CRISP CHAMFERED EDGES (52%) -> giftPart = 0 ----
  if (r < 0.52) {
    const isEdge = Math.random() < 0.24;
    if (isEdge) {
      // Razor-crisp glowing silhouette edges of the box base!
      const edgeIdx = Math.floor(Math.random() * 8);
      const t = Math.random() * 2 - 1;
      const jit = (Math.random() - 0.5) * 0.06;
      if (edgeIdx < 4) {
        // 4 vertical corner pillars
        const sx = edgeIdx % 2 === 0 ? -1 : 1;
        const sz = edgeIdx < 2 ? -1 : 1;
        outPos.set(sx * halfW + jit, baseY + Math.random() * boxH, sz * halfW + jit);
      } else {
        // 4 bottom perimeter edges
        const e = edgeIdx - 4;
        if (e < 2) outPos.set(t * halfW, baseY + jit, (e === 0 ? -1 : 1) * halfW + jit);
        else outPos.set((e === 2 ? -1 : 1) * halfW + jit, baseY + jit, t * halfW);
      }
      outColor.copy(cRoseQuartz).lerp(cPearlWhite, 0.35 + Math.random() * 0.3);
    } else {
      // 4 side walls + bottom base (with vertical satin ribbon channels!)
      const face = Math.floor(Math.random() * 4);
      const u = (Math.random() * 2 - 1) * halfW;
      const v = Math.random() * boxH;
      const depthJit = (Math.random() - 0.5) * 0.08;

      if (face === 0) outPos.set(u, baseY + v, halfW + depthJit);
      else if (face === 1) outPos.set(u, baseY + v, -halfW + depthJit);
      else if (face === 2) outPos.set(halfW + depthJit, baseY + v, u);
      else outPos.set(-halfW + depthJit, baseY + v, u);

      const onRibbon = Math.abs(u) < ribHalfW;
      if (onRibbon) {
        outColor.copy(cChampagne).lerp(cWarmGold, Math.abs(u) / ribHalfW * 0.55);
        return 2.0; // ribbon streamer -> unties cleanly when unwrapping!
      } else {
        const hNorm = v / boxH;
        outColor.copy(cVelvetPlum).lerp(cOrchidSilk, hNorm * 0.55);
        if (Math.random() < 0.18) outColor.lerp(cAuroraTeal, 0.42);
      }
    }
    return 0.0;
  }

  // ---- 2. VERTICAL SATIN CROSS-RIBBONS DENSE HIGHLIGHTS (12%) -> giftPart = 2 (unties!) ----
  if (r < 0.64) {
    const face = Math.floor(Math.random() * 4);
    const u = (Math.random() * 2 - 1) * ribHalfW;
    const v = Math.random() * boxH;
    const outOff = 0.045;
    if (face === 0) outPos.set(u, baseY + v, halfW + outOff);
    else if (face === 1) outPos.set(u, baseY + v, -halfW - outOff);
    else if (face === 2) outPos.set(halfW + outOff, baseY + v, u);
    else outPos.set(-halfW - outOff, baseY + v, u);

    outColor.copy(cChampagne).lerp(cWarmGold, Math.random() * 0.45);
    return 2.0;
  }

  // ---- 3. OVERHANGING LID + TOP CROSS-RIBBONS (20%) -> giftPart = 1 (lid) or 2 (ribbon!) ----
  if (r < 0.84) {
    const onTop = Math.random() < 0.48;
    if (onTop) {
      const x = (Math.random() * 2 - 1) * lidHalfW;
      const z = (Math.random() * 2 - 1) * lidHalfW;
      outPos.set(x, lidY0 + lidH + (Math.random() - 0.5) * 0.06, z);
      const onRib = Math.abs(x) < ribHalfW || Math.abs(z) < ribHalfW;
      if (onRib) {
        outColor.copy(cChampagne).lerp(cWarmGold, 0.35);
        return 2.0;
      } else {
        outColor.copy(cRoseQuartz).lerp(cOrchidSilk, 0.45);
      }
    } else {
      const face = Math.floor(Math.random() * 4);
      const u = (Math.random() * 2 - 1) * lidHalfW;
      const v = Math.random() * lidH;
      if (face === 0) outPos.set(u, lidY0 + v, lidHalfW);
      else if (face === 1) outPos.set(u, lidY0 + v, -lidHalfW);
      else if (face === 2) outPos.set(lidHalfW, lidY0 + v, u);
      else outPos.set(-lidHalfW, lidY0 + v, u);

      const onRib = Math.abs(u) < ribHalfW;
      const isRim = v < 0.09 || v > lidH - 0.09;
      if (onRib) {
        outColor.copy(cChampagne);
        return 2.0;
      } else if (isRim) {
        outColor.copy(cPearlWhite).lerp(cRoseQuartz, 0.45);
      } else {
        outColor.copy(cRoseQuartz).lerp(cVelvetPlum, 0.45);
      }
    }
    return 1.0;
  }

  // ---- 4. SCULPTED 4-LOOP COUTURE CHAMPAGNE-GOLD BOW & DRAPED TAILS (16%) -> giftPart = 2 (unties!) ----
  const bowBaseY = lidY0 + lidH + 0.08;
  const bowChoice = Math.random();
  if (bowChoice < 0.76) {
    const loopIdx = Math.floor(Math.random() * 4);
    const baseAng = loopIdx * (Math.PI * 0.5) + Math.PI * 0.25;
    const t = Math.random() * Math.PI * 2;
    const loopLen = 1.48;
    const loopH = 1.05;
    const rad = Math.abs(Math.sin(t * 0.5)) * loopLen;
    const elev = Math.sin(t) * 0.5 + 0.5;
    const y = bowBaseY + Math.pow(elev, 0.72) * loopH * Math.sin(t * 0.5);
    const ribbonThick = (Math.random() - 0.5) * 0.34;
    const perpAng = baseAng + Math.PI * 0.5;

    outPos.set(
      Math.cos(baseAng) * rad + Math.cos(perpAng) * ribbonThick,
      Math.max(bowBaseY, y + (Math.random() - 0.5) * 0.08),
      Math.sin(baseAng) * rad + Math.sin(perpAng) * ribbonThick
    );
    outColor.copy(cChampagne).lerp(cPearlWhite, Math.random() * 0.28);
  } else if (bowChoice < 0.90) {
    const side = Math.random() < 0.5 ? 1 : -1;
    const s = Math.random();
    const ang = side > 0 ? 0.65 : Math.PI - 0.65;
    const dist = 0.25 + s * 1.95;
    const perp = ang + Math.PI * 0.5;
    const w = (Math.random() - 0.5) * 0.26;
    outPos.set(
      Math.cos(ang) * dist + Math.cos(perp) * w,
      bowBaseY + 0.05 + Math.sin(s * Math.PI) * 0.16,
      Math.sin(ang) * dist + Math.sin(perp) * w
    );
    outColor.copy(cWarmGold).lerp(cChampagne, 0.55);
  } else {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const rad = 0.16 + Math.random() * 0.26;
    outPos.set(
      Math.sin(phi) * Math.cos(theta) * rad,
      bowBaseY + 0.22 + Math.cos(phi) * rad * 0.75,
      Math.sin(phi) * Math.sin(theta) * rad
    );
    outColor.copy(cChampagne).lerp(cWarmGold, 0.35);
  }
  return 2.0;
}

function sample3DHeartPointAndNormal(outPos: THREE.Vector3, outNormal: THREE.Vector3): number {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);

  const dx = Math.sin(phi) * Math.cos(theta);
  const dy = Math.cos(phi);
  const dz = Math.sin(phi) * Math.sin(theta);

  let lo = 0.0;
  let hi = 1.65;
  for (let iter = 0; iter < 9; iter++) {
    const mid = 0.5 * (lo + hi);
    const x = dx * mid;
    const y = dy * mid;
    const z = dz * mid;
    const a = x * x + 2.25 * z * z + y * y - 1.0;
    const y3 = y * y * y;
    const f = a * a * a - x * x * y3 - 0.1125 * z * z * y3;
    if (f < 0) lo = mid;
    else hi = mid;
  }

  const rSurf = 0.5 * (lo + hi);
  const sx = dx * rSurf;
  const sy = dy * rSurf;
  const sz = dz * rSurf;

  const a = sx * sx + 2.25 * sz * sz + sy * sy - 1.0;
  const a2 = a * a;
  const sy2 = sy * sy;
  const sy3 = sy2 * sy;
  const gx = 6.0 * a2 * sx - 2.0 * sx * sy3;
  const gy = 6.0 * a2 * sy - 3.0 * sx * sx * sy2 - 0.3375 * sz * sz * sy2;
  const gz = 13.5 * a2 * sz - 0.225 * sz * sy3;

  outNormal.set(gx, gy, gz);
  if (outNormal.lengthSq() < 1e-6) outNormal.set(dx, dy, dz);
  else outNormal.normalize();

  const isShell = Math.random() < 0.82 ? 1.0 : 0.0;
  const shellFactor = isShell > 0.5 ? 0.975 + Math.random() * 0.045 : 0.48 + Math.random() * 0.48;
  const scale = 3.30;
  outPos.set(sx * shellFactor * scale, sy * shellFactor * scale + 5.15, sz * shellFactor * scale);
  return isShell;
}

interface GrowthComet {
  points: THREE.Points;
  material: THREE.ShaderMaterial;
  angleOffset: number;
}

export class AuroraTreeSystem {
  public readonly group = new THREE.Group();
  public readonly northStarHitTarget: THREE.Mesh;
  public readonly giftBoxHitTarget: THREE.Mesh;
  public readonly heartHitTarget: THREE.Mesh;
  public readonly seedHitTarget: THREE.Mesh;

  private readonly particleMaterial: THREE.ShaderMaterial;
  private readonly floorRippleMesh: THREE.Mesh;
  private readonly floorRippleMat: THREE.ShaderMaterial;
  private readonly starGroup = new THREE.Group();
  private readonly starSculptureMat: THREE.ShaderMaterial;
  private readonly starFlareMaterial: THREE.ShaderMaterial;
  private readonly starSculptureMesh: THREE.Mesh;
  private readonly seedGroup = new THREE.Group();
  private readonly growthComets: GrowthComet[] = [];

  constructor(pixelRatio: number) {
    const count = 38000;
    const positions = new Float32Array(count * 3);
    const treePos = new Float32Array(count * 3);
    const giftPos = new Float32Array(count * 3);
    const heartPos = new Float32Array(count * 3);
    const heartNormals = new Float32Array(count * 3);
    const treeColors = new Float32Array(count * 3);
    const giftColors = new Float32Array(count * 3);
    const heartColors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const tierNorms = new Float32Array(count);
    const branchOuts = new Float32Array(count);
    const giftParts = new Float32Array(count);
    const kinds = new Float32Array(count);

    const cDeepPine = new THREE.Color('#136f7e');
    const cCyan = new THREE.Color('#5ef2df');
    const cIceBlue = new THREE.Color('#66b5ff');
    const cLavender = new THREE.Color('#c588ff');
    const cRose = new THREE.Color('#f772b6');
    const cBlush = new THREE.Color('#fde2f3');
    const cChampagne = new THREE.Color('#ffe9b5');
    const cAmberGold = new THREE.Color('#fac475');
    const cDeepRuby = new THREE.Color('#c84498');

    const tempColor = new THREE.Color();
    const tempGift = new THREE.Vector3();
    const tempGiftColor = new THREE.Color();
    const tempHeart = new THREE.Vector3();
    const tempHeartNorm = new THREE.Vector3();

    const treeHeight = 9.05;
    const baseRadius = 3.45;
    const numTiers = 12;

    interface BranchSpec {
      tierY: number;
      tierNorm: number;
      angle: number;
      length: number;
      droop: number;
    }
    const branches: BranchSpec[] = [];
    for (let t = 0; t < numTiers; t++) {
      const tierNorm = t / (numTiers - 1);
      const tierY = 0.65 + tierNorm * (treeHeight - 0.55);
      const branchesInTier = Math.max(5, Math.round(17 - tierNorm * 11));
      const baseTierLen = baseRadius * Math.pow(1.0 - tierNorm * 0.91, 0.94);

      for (let b = 0; b < branchesInTier; b++) {
        const angle = (b / branchesInTier) * Math.PI * 2 + t * 0.78 + (Math.random() - 0.5) * 0.24;
        const len = baseTierLen * (0.86 + Math.random() * 0.28);
        const droop = (0.34 + Math.random() * 0.18) * (1.0 - tierNorm * 0.55);
        branches.push({ tierY, tierNorm, angle, length: len, droop });
      }
    }

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const randKind = Math.random();

      let hNorm = 0;
      let branchOut = 0.5;
      let tx = 0;
      let ty = 0;
      let tz = 0;
      let kind = 0;

      if (randKind < 0.65) {
        kind = 0;
        const bIdx = Math.floor(Math.pow(Math.random(), 0.85) * branches.length);
        const br = branches[Math.min(branches.length - 1, bIdx)];

        const u = Math.pow(Math.random(), 0.72);
        branchOut = u;
        const r = br.length * u;

        const droopY = -br.droop * (u * u) + 0.14 * Math.pow(u, 4.0);
        const spreadWidth = (0.38 * (1.0 - u * 0.65) + 0.06) * (1.0 - br.tierNorm * 0.45);
        const spreadAngle = br.angle + Math.PI * 0.5;
        const sideOffset = (Math.random() - 0.5) * 2.0 * spreadWidth;
        const vertOffset = (Math.random() - 0.42) * 0.28 * (1.0 - u * 0.5);

        tx = Math.cos(br.angle) * r + Math.cos(spreadAngle) * sideOffset;
        tz = Math.sin(br.angle) * r + Math.sin(spreadAngle) * sideOffset;
        ty = br.tierY + droopY + vertOffset;

        hNorm = THREE.MathUtils.clamp((ty - 0.4) / treeHeight, 0, 1);
        sizes[i] = 0.65 + Math.random() * 0.95;

        const colorPos = THREE.MathUtils.clamp(hNorm + (Math.random() - 0.5) * 0.15, 0, 1);
        if (colorPos < 0.36) {
          tempColor.copy(cCyan).lerp(cIceBlue, colorPos / 0.36);
        } else if (colorPos < 0.70) {
          tempColor.copy(cIceBlue).lerp(cLavender, (colorPos - 0.36) / 0.34);
        } else {
          tempColor.copy(cLavender).lerp(cRose, (colorPos - 0.70) / 0.30);
        }
        tempColor.lerp(cDeepPine, (1.0 - u) * 0.34);
        if (u > 0.84 && Math.random() < 0.22) {
          tempColor.lerp(cBlush, 0.38);
        }
      } else if (randKind < 0.80) {
        kind = 1;
        const garlandStrand = Math.floor(Math.random() * 2);
        const t = Math.pow(Math.random(), 0.78);
        const turns = 5.5;
        const angle = t * Math.PI * 2 * turns + garlandStrand * Math.PI;
        const envR = baseRadius * Math.pow(1.0 - t * 0.94, 0.92) + 0.08;

        const sagWave = Math.abs(Math.sin(angle * 3.5));
        const sag = -0.22 * (1.0 - sagWave) * (1.0 - t * 0.65);

        const jitter = (Math.random() - 0.5) * 0.09;
        tx = Math.cos(angle) * (envR + jitter);
        tz = Math.sin(angle) * (envR + jitter);
        ty = 0.62 + t * (treeHeight - 0.55) + sag + (Math.random() - 0.5) * 0.06;

        hNorm = THREE.MathUtils.clamp((ty - 0.4) / treeHeight, 0, 1);
        branchOut = 1.0;
        const isBulb = Math.random() < 0.22;
        sizes[i] = isBulb ? 1.55 + Math.random() * 0.95 : 0.55 + Math.random() * 0.65;
        tempColor.copy(isBulb ? cChampagne : cAmberGold);
      } else if (randKind < 0.91) {
        kind = 2;
        const stream = Math.random() < 0.5 ? 0 : Math.PI;
        const t = Math.random();
        const angle = t * Math.PI * 2 * 3.2 + stream + (Math.random() - 0.5) * 0.38;
        const envR = baseRadius * Math.pow(1.0 - t * 0.90, 0.92) + 0.32 + Math.random() * 0.48;

        tx = Math.cos(angle) * envR;
        tz = Math.sin(angle) * envR;
        ty = 0.45 + t * (treeHeight + 0.15) + (Math.random() - 0.5) * 0.25;

        hNorm = THREE.MathUtils.clamp(t, 0, 1);
        branchOut = 0.95;
        sizes[i] = 0.48 + Math.random() * 0.95;

        if (t < 0.45) {
          tempColor.copy(cCyan).lerp(cLavender, t / 0.45);
        } else {
          tempColor.copy(cLavender).lerp(cRose, (t - 0.45) / 0.55);
        }
      } else {
        kind = 3;
        const t = Math.random();
        const maxR = baseRadius * (1.0 - t) * 0.38;
        const r = maxR * Math.sqrt(Math.random());
        const angle = Math.random() * Math.PI * 2;

        tx = Math.cos(angle) * r;
        tz = Math.sin(angle) * r;
        ty = 0.3 + t * (treeHeight - 0.4);
        hNorm = t;
        branchOut = 0.25;
        sizes[i] = 0.7 + Math.random() * 0.9;
        tempColor.copy(cDeepPine).lerp(cAmberGold, Math.random() * 0.35);
      }

      positions[i3] = tx;
      positions[i3 + 1] = ty;
      positions[i3 + 2] = tz;

      treePos[i3] = tx;
      treePos[i3 + 1] = ty;
      treePos[i3 + 2] = tz;

      treeColors[i3] = tempColor.r;
      treeColors[i3 + 1] = tempColor.g;
      treeColors[i3 + 2] = tempColor.b;

      // Sample Giant Christmas Gift Box target position & couture palette!
      const giftPart = sampleGiantGiftBoxPoint(tempGift, tempGiftColor);
      giftPos[i3] = tempGift.x;
      giftPos[i3 + 1] = tempGift.y;
      giftPos[i3 + 2] = tempGift.z;
      giftColors[i3] = tempGiftColor.r;
      giftColors[i3 + 1] = tempGiftColor.g;
      giftColors[i3 + 2] = tempGiftColor.b;
      giftParts[i] = giftPart;

      sample3DHeartPointAndNormal(tempHeart, tempHeartNorm);
      heartPos[i3] = tempHeart.x;
      heartPos[i3 + 1] = tempHeart.y;
      heartPos[i3 + 2] = tempHeart.z;

      heartNormals[i3] = tempHeartNorm.x;
      heartNormals[i3 + 1] = tempHeartNorm.y;
      heartNormals[i3 + 2] = tempHeartNorm.z;

      const heartH = THREE.MathUtils.clamp((tempHeart.y - 1.8) / 6.8, 0, 1);
      if (kind === 1) {
        tempColor.copy(cChampagne);
      } else if (Math.random() < 0.15) {
        tempColor.copy(cCyan).lerp(cLavender, 0.30);
      } else if (heartH < 0.38) {
        tempColor.copy(cDeepRuby).lerp(cRose, heartH / 0.38);
      } else if (heartH < 0.72) {
        tempColor.copy(cRose).lerp(cLavender, (heartH - 0.38) / 0.34);
      } else {
        tempColor.copy(cLavender).lerp(cBlush, (heartH - 0.72) / 0.28);
      }

      heartColors[i3] = tempColor.r;
      heartColors[i3 + 1] = tempColor.g;
      heartColors[i3 + 2] = tempColor.b;

      phases[i] = Math.random() * 6.283;
      tierNorms[i] = hNorm;
      branchOuts[i] = branchOut;
      kinds[i] = kind;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aTreePos', new THREE.BufferAttribute(treePos, 3));
    geometry.setAttribute('aGiftPos', new THREE.BufferAttribute(giftPos, 3));
    geometry.setAttribute('aHeartPos', new THREE.BufferAttribute(heartPos, 3));
    geometry.setAttribute('aHeartNormal', new THREE.BufferAttribute(heartNormals, 3));
    geometry.setAttribute('aTreeColor', new THREE.BufferAttribute(treeColors, 3));
    geometry.setAttribute('aGiftColor', new THREE.BufferAttribute(giftColors, 3));
    geometry.setAttribute('aHeartColor', new THREE.BufferAttribute(heartColors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aTierNorm', new THREE.BufferAttribute(tierNorms, 1));
    geometry.setAttribute('aBranchOut', new THREE.BufferAttribute(branchOuts, 1));
    geometry.setAttribute('aGiftPart', new THREE.BufferAttribute(giftParts, 1));
    geometry.setAttribute('aKind', new THREE.BufferAttribute(kinds, 1));

    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader: treeParticleVertexShader,
      fragmentShader: treeParticleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uGrowTime: { value: 0 },
        uGiftMorph: { value: 0 },
        uHeartMorph: { value: 0 },
        uRibbonUntie: { value: 0 },
        uGiftHover: { value: 0 },
        uMorphDir: { value: 1 },
        uBass: { value: 0 },
        uMid: { value: 0 },
        uTreble: { value: 0 },
        uBeatPulse: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
    });

    const points = new THREE.Points(geometry, this.particleMaterial);
    points.frustumCulled = false;
    this.group.add(points);

    // 2. Heartbeat-Synchronized Bottom Ripple Halo Pool (radiates across floor on every single heartbeat!)
    const rippleGeo = new THREE.PlaneGeometry(26, 26);
    rippleGeo.rotateX(-Math.PI / 2);
    this.floorRippleMat = new THREE.ShaderMaterial({
      vertexShader: floorRippleVertexShader,
      fragmentShader: floorRippleFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uHeartAlpha: { value: 0 },
        uBass: { value: 0 },
      },
    });
    this.floorRippleMesh = new THREE.Mesh(rippleGeo, this.floorRippleMat);
    this.floorRippleMesh.position.set(0, 0.16, 0);
    this.floorRippleMesh.renderOrder = 2;
    this.floorRippleMesh.visible = false;
    this.group.add(this.floorRippleMesh);

    // 3. Invisible interactive click target covering the Giant Gift Box so user can click it directly to unwrap!
    this.giftBoxHitTarget = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 5.4, 5.2),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.giftBoxHitTarget.position.set(0, 3.1, 0);
    this.group.add(this.giftBoxHitTarget);

    // 3b. Invisible interactive click target covering the Floating 3D Aurora Heart so clicking it returns cleanly to the Tree!
    this.heartHitTarget = new THREE.Mesh(
      new THREE.SphereGeometry(3.4, 14, 14),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.heartHitTarget.position.set(0, 5.15, 0);
    this.group.add(this.heartHitTarget);

    // 4. Single Poised Ascending Starlight Ribbon guiding calm upward tree illumination
    this.createGrowthComet(pixelRatio, 0, '#fff7de', '#5eead4');

    // 5. Sculpted 3D 8-Point Bethlehem Crystal North Star
    this.starGroup.position.set(0, 9.55, 0);
    const starGeo = createBethlehemStarGeometry();
    this.starSculptureMat = new THREE.ShaderMaterial({
      vertexShader: starSculptureVertexShader,
      fragmentShader: starSculptureFragmentShader,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uHover: { value: 0 },
      },
    });
    this.starSculptureMesh = new THREE.Mesh(starGeo, this.starSculptureMat);
    this.starGroup.add(this.starSculptureMesh);

    this.starFlareMaterial = new THREE.ShaderMaterial({
      vertexShader: anamorphicFlareVertexShader,
      fragmentShader: anamorphicFlareFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uTreble: { value: 0 },
        uHover: { value: 0 },
      },
    });
    const flarePlane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.8), this.starFlareMaterial);
    flarePlane.name = 'starFlare';
    this.starGroup.add(flarePlane);

    this.northStarHitTarget = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 16, 16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.starGroup.add(this.northStarHitTarget);
    this.group.add(this.starGroup);

    // Hidden legacy seed target
    this.seedHitTarget = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.seedGroup.visible = false;
    this.seedGroup.add(this.seedHitTarget);
    this.group.add(this.seedGroup);
  }

  private createGrowthComet(
    pixelRatio: number,
    angleOffset: number,
    headHex: string,
    tailHex: string
  ): void {
    const trailCount = 90;
    const pos = new Float32Array(trailCount * 3);
    const fracs = new Float32Array(trailCount);
    const sizes = new Float32Array(trailCount);

    for (let i = 0; i < trailCount; i++) {
      const f = i / (trailCount - 1);
      fracs[i] = f;
      sizes[i] = 0.65 + f * f * 2.8;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aTrailFrac', new THREE.BufferAttribute(fracs, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: cometTrailVertexShader,
      fragmentShader: cometTrailFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: pixelRatio },
        uHeadColor: { value: new THREE.Color(headHex) },
        uTailColor: { value: new THREE.Color(tailHex) },
        uOpacity: { value: 0 },
      },
    });

    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.group.add(pts);
    this.growthComets.push({ points: pts, material: mat, angleOffset });
  }

  public setMorphDirection(dir: 1 | -1): void {
    this.particleMaterial.uniforms.uMorphDir.value = dir;
  }

  public setPixelRatio(pr: number): void {
    this.particleMaterial.uniforms.uPixelRatio.value = pr;
    this.growthComets.forEach((c) => {
      c.material.uniforms.uPixelRatio.value = pr;
    });
  }

  public update(
    elapsedTime: number,
    delta: number,
    camera: THREE.Camera,
    audio: AudioMetrics,
    growTime: number,
    giftMorph: number,
    heartMorph: number,
    lidOpen: number,
    starHovered: boolean,
    giftHovered: boolean
  ): void {
    const u = this.particleMaterial.uniforms;
    u.uTime.value = elapsedTime;
    u.uGrowTime.value = growTime;
    u.uGiftMorph.value = giftMorph;
    u.uHeartMorph.value = heartMorph;
    u.uRibbonUntie.value = lidOpen;
    const prevGiftHover = u.uGiftHover.value as number;
    u.uGiftHover.value = prevGiftHover + ((giftHovered ? 1 : 0) - prevGiftHover) * 0.12;
    u.uBass.value = audio.bass;
    u.uMid.value = audio.mid;
    u.uTreble.value = audio.treble;
    u.uBeatPulse.value = audio.beatPulse;

    // Dignified turntable rotation (gentle in Tree, stately in Gift Box, poised in Heart)
    const rotSpeed = heartMorph > 0.5 ? 0.11 : giftMorph > 0.5 ? 0.085 : 0.064;
    this.group.rotation.y += delta * rotSpeed;

    // Heartbeat-synchronized bottom floor ripple halo (smoothly blooms when Heart reveals!)
    const rippleAlpha = THREE.MathUtils.smoothstep(heartMorph, 0.35, 0.92);
    this.floorRippleMesh.visible = rippleAlpha > 0.004;
    if (this.floorRippleMesh.visible) {
      this.floorRippleMat.uniforms.uTime.value = elapsedTime;
      this.floorRippleMat.uniforms.uHeartAlpha.value = rippleAlpha;
      this.floorRippleMat.uniforms.uBass.value = audio.bass;
    }

    // Single serene ascending starlight thread guiding upward tree illumination
    const cometProgress = THREE.MathUtils.smoothstep(growTime, 0.02, 0.66);
    const cometFadeIn = THREE.MathUtils.smoothstep(growTime, 0.01, 0.08);
    const cometFadeOut = 1.0 - THREE.MathUtils.smoothstep(growTime, 0.60, 0.72);
    const cometOpacity = cometFadeIn * cometFadeOut * 0.85;

    for (const comet of this.growthComets) {
      comet.material.uniforms.uOpacity.value = cometOpacity;
      if (cometOpacity <= 0.005) continue;

      const posAttr = comet.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      const trailLen = 0.24;
      const n = posAttr.count;
      for (let i = 0; i < n; i++) {
        const frac = i / (n - 1);
        const t = Math.max(0, cometProgress - (1 - frac) * trailLen);
        const y = 0.45 + t * 9.1;
        const radius = 3.65 * Math.pow(1.0 - t * 0.96, 0.9) * (0.25 + 0.75 * Math.min(1, t * 5));
        const angle = t * Math.PI * 2 * 3.8 + comet.angleOffset;
        const spread = (1 - frac) * 0.14;
        posAttr.setXYZ(
          i,
          Math.cos(angle) * radius + Math.sin(i * 1.7 + elapsedTime * 10) * spread,
          y + Math.cos(i * 1.3) * spread * 0.5,
          Math.sin(angle) * radius + Math.cos(i * 1.9 + elapsedTime * 10) * spread
        );
      }
      posAttr.needsUpdate = true;
    }

    // Bethlehem North Star fades gracefully as Tree morphs into Giant Gift Box or Heart
    const anyMorph = Math.max(giftMorph, heartMorph);
    const starAppear = THREE.MathUtils.smoothstep(growTime, 0.61, 0.70);
    const starMorphFade = 1.0 - THREE.MathUtils.smoothstep(anyMorph, 0.0, 0.38);
    const starOpacity = starAppear * starMorphFade;
    this.starGroup.visible = starOpacity > 0.01;
    if (this.starGroup.visible) {
      this.starSculptureMesh.rotation.y = elapsedTime * 0.65;
      const hoverVal = this.starSculptureMat.uniforms.uHover.value as number;
      const nextHover = hoverVal + ((starHovered ? 1 : 0) - hoverVal) * 0.12;
      this.starSculptureMat.uniforms.uHover.value = nextHover;
      this.starSculptureMat.uniforms.uTime.value = elapsedTime;
      this.starSculptureMat.uniforms.uOpacity.value = starOpacity;

      const popScale = 0.65 + 0.35 * THREE.MathUtils.smoothstep(growTime, 0.61, 0.74);
      const s = popScale * (1.0 + nextHover * 0.22) * (0.98 + 0.03 * Math.sin(elapsedTime * 2.5));
      this.starGroup.scale.setScalar(s);

      this.starFlareMaterial.uniforms.uTime.value = elapsedTime;
      this.starFlareMaterial.uniforms.uOpacity.value = starOpacity * 0.82;
      this.starFlareMaterial.uniforms.uTreble.value = audio.treble;
      this.starFlareMaterial.uniforms.uHover.value = nextHover;

      const flare = this.starGroup.getObjectByName('starFlare');
      if (flare) flare.lookAt(camera.position);
    }
  }
}
