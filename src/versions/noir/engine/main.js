// After threejs-conf by Jaume Sanchez (github.com/spite/threejs-conf), MIT.
// This is the base's main.js and modules/common.js wrapped in mount(el, opts): the scene,
// lights, cursor light, physics stepping, post chain and every constant are the authors'.
// Removed: the GUI panel, stats, URL state, sound, device tilt, orbit controls, attract mode.
// Added for this site: words that swap with the base's own burst, a fit-to-stage scale,
// a paper ground behind the letters, and dispose().
import {
  WebGLRenderer,
  PerspectiveCamera,
  SRGBColorSpace,
  Scene,
  Mesh,
  Color,
  Vector2,
  Vector3,
  Quaternion,
  Plane,
  Raycaster,
  Group,
  HemisphereLight,
  SphereGeometry,
  DirectionalLight,
  PointLight,
} from "three";
import { createParams } from "./guspira/params.js";
import { signal, tweened, batch, effectRAF } from "./guspira/reactive.js";
import { collectLights, loadEnvMap } from "./modules/material.js";
import { Easings } from "./modules/easings.js";
import { loadFont } from "./modules/GlyphSDF.js";
import { SSAO } from "./modules/SSAO.js";
import { Physics } from "./modules/Physics.js";
import { createLetters } from "./modules/letters.js";
import { makeGlowMaterial } from "./modules/letterMaterial.js";
import { defaults, QUALITY, LOOKS, FEELS } from "./modules/defaults.js";

const initialFov = 35;
const TIERS = ["low", "medium", "high", "ultra"];

let ammoReady = null;
function loadAmmo(dir) {
  if (ammoReady) return ammoReady;
  ammoReady = new Promise((resolve, reject) => {
    const boot = () => window.Ammo({ locateFile: (file) => dir + file }).then(resolve, reject);
    if (typeof window.Ammo === "function") return boot();
    const script = document.createElement("script");
    script.src = dir + "ammo.wasm.js";
    script.onload = boot;
    script.onerror = () => reject(new Error("could not load ammo"));
    document.head.appendChild(script);
  });
  return ammoReady;
}

// The post chain ends in ACES and an sRGB encode (shaders/final.js). To make the stage
// ground come out as exactly the page's paper, find the scene value that maps onto it.
function fit(v) {
  return (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
}
function tonemap(c, exposure) {
  const r = (c[0] * exposure) / 0.6;
  const g = (c[1] * exposure) / 0.6;
  const b = (c[2] * exposure) / 0.6;
  const x = fit(0.59719 * r + 0.35458 * g + 0.04823 * b);
  const y = fit(0.076 * r + 0.90834 * g + 0.01566 * b);
  const z = fit(0.0284 * r + 0.13383 * g + 0.83777 * b);
  return [
    1.60475 * x - 0.53108 * y - 0.07367 * z,
    -0.10208 * x + 1.10813 * y - 0.00605 * z,
    -0.00327 * x - 0.07276 * y + 1.07602 * z,
  ];
}
function beforeTonemap(hex, exposure) {
  const want = new Color(hex);
  const target = [want.r, want.g, want.b];
  const c = [...target];
  for (let i = 0; i < 60; i++) {
    const out = tonemap(c, exposure);
    for (let k = 0; k < 3; k++) c[k] *= target[k] / Math.max(out[k], 1e-4);
  }
  return new Color().setRGB(c[0], c[1], c[2]);
}

export async function mount(el, opts) {
  const cleanups = [];
  let disposed = false;
  const on = (target, type, fn) => {
    target.addEventListener(type, fn);
    cleanups.push(() => target.removeEventListener(type, fn));
  };

  // ---- modules/common.js, sized to the stage element instead of the window ----

  // fit state (see refit below)
  let frame = 1;
  let endOn = false;
  let endMix = 0;
  let fitDirty = true;
  let wantScale = 1.4;
  let seenRevision = -1;
  const span = { w: 1.84, h: 1, x: 0 };

  let MAX_PIXEL_RATIO = 2;
  const renderer = new WebGLRenderer({ alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
  renderer.outputColorSpace = SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  el.appendChild(canvas);

  const camera = new PerspectiveCamera(initialFov, 1, 0.1, 100);
  const resizeFns = [];

  function setMaxPixelRatio(value) {
    const next = Math.max(value, 0.5);
    if (next === MAX_PIXEL_RATIO) return;
    MAX_PIXEL_RATIO = next;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, next));
    resize();
  }

  function onResize(fn) {
    resizeFns.push(fn);
    resize();
  }

  function resize() {
    const w = Math.max(el.clientWidth, 2);
    const h = Math.max(el.clientHeight, 2);
    renderer.setSize(w, h);

    for (const fn of resizeFns) fn(w, h);

    camera.aspect = w / h;
    if (w < h) {
      const initialAspect = 1;
      const horizontalFOV =
        2 * Math.atan(Math.tan((initialFov * Math.PI) / 180 / 2) * initialAspect);
      const newVFovRad = 2 * Math.atan(Math.tan(horizontalFOV / 2) / camera.aspect);
      camera.fov = newVFovRad * (180 / Math.PI);
    } else {
      camera.fov = initialFov;
    }
    camera.updateProjectionMatrix();
    fitDirty = true;
  }

  const observer = new ResizeObserver(() => resize());
  observer.observe(el);
  cleanups.push(() => observer.disconnect());

  let running = true;

  // ---- main.js ----

  const blendFactor = tweened(0, 1000);

  const background = new Color();
  const bgLight = new Color();
  const skyColor = new Color();
  const groundColor = new Color();

  const params = createParams({
    ...defaults,
    ...QUALITY[opts.quality],
    ...LOOKS[opts.look],
    ...FEELS[opts.feel],
    ...opts.stage,
    line1: opts.line1,
    line2: opts.line2,
  });

  const paper = opts.ground ? beforeTonemap(opts.ground, params.exposure.peek()) : null;

  function applyQuality(name) {
    const preset = QUALITY[name];
    if (!preset) return;
    batch(() => {
      for (const [key, value] of Object.entries({ ...preset, ...opts.stage })) params[key].set(value);
    });
    regenerate();
  }

  function regenerate() {
    rebuild.set(rebuild.peek() + 1);
  }

  const tint = { hue: NaN, spread: NaN, sat: NaN, light: NaN, count: 0 };

  const scene = new Scene();
  const group = new Group();
  scene.add(group);

  const light = new DirectionalLight(0xffffff, 3);
  light.position.set(3, 6, 3);
  scene.add(light);

  const KEY_HOME = new Vector3(3, 6, 3).normalize();
  const keyDir = new Vector3();
  const backDir = new Vector3();
  const cameraRight = new Vector3();
  const worldUp = new Vector3(0, 1, 0);

  const cursorLight = new PointLight(0xffffff, 0, 4, 2);
  cursorLight.position.fromArray(opts.rest);
  scene.add(cursorLight);

  const NO_SHADOW_LAYER = 1;

  const cursorBall = new Mesh(
    new SphereGeometry(1, 32, 24),
    makeGlowMaterial(camera, new Color().setScalar(6)),
  );
  cursorBall.frustumCulled = false;
  cursorBall.layers.set(NO_SHADOW_LAYER);
  camera.layers.enable(NO_SHADOW_LAYER);
  scene.add(cursorBall);

  const BALL_SIZE = 0.06;
  const lightProxy = { position: new Vector3(), quaternion: new Quaternion() };
  const lightTarget = new Vector3();
  let lightEntry = null;
  const PULSE_STIFFNESS = 180;
  const PULSE_DAMPING = 14;
  const PULSE_STEP = 1 / 240;
  const MAX_DT = 1 / 30;
  const BALL_SMOOTH = 0.35;
  let pulse = 0;
  let pulseVelocity = 0;
  const ballUp = new Vector3(0, 1, 0);
  const ballDir = new Vector3(0, 1, 0);
  const ballDelta = new Vector3();
  const ballPrevious = new Vector3();
  const ballVelocity = new Vector3();

  const hemiLight = new HemisphereLight(0xffffff, 0xffffff, 2);
  hemiLight.position.set(0, 1, 0);
  scene.add(hemiLight);

  const [font, ammo] = await Promise.all([
    loadFont(opts.assets + opts.font),
    loadAmmo(opts.assets),
  ]);
  if (disposed) {
    renderer.dispose();
    return null;
  }
  const physics = new Physics(ammo);

  const revision = signal(0);
  const rebuild = signal(0);

  group.scale.setScalar(1.4);

  const text = createLetters({
    renderer,
    camera,
    scene,
    group,
    physics,
    font,
    params,
    revision,
    rebuild,
    tint,
    bgLight,
  });
  const letters = text.letters;

  cleanups.push(
    effectRAF(() => {
      revision();
      light.color.set(params.keyColor());
      light.intensity = params.keyIntensity();
      hemiLight.color.set(params.skyColor());
      hemiLight.groundColor.set(params.groundColor());
      hemiLight.intensity = params.skyIntensity();

      const lights = collectLights(scene);
      for (const letter of letters) letter.material.syncLights(lights);
    }),
  );

  const ssao = new SSAO();
  const ao = ssao.shader.uniforms;
  const mb = ssao.blurShader.uniforms;
  ssao.setLight(light.position.x, light.position.y, light.position.z);

  const shadowCenter = new Vector3();
  const pointerScenePoint = new Vector3();
  const pullPoint = new Vector3();

  const MAX_CLICK_CHARGE = 4;
  let clickCharge = 0;

  function fitShadow() {
    const s = group.scale.x || 1;
    if (!letters.length) return;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;

    for (const letter of letters) {
      const r = letter.userData.bodyRadius * s;
      const x = letter.position.x * s + group.position.x;
      const y = letter.position.y * s + group.position.y;
      const z = letter.position.z * s + group.position.z;
      minX = Math.min(minX, x - r);
      maxX = Math.max(maxX, x + r);
      minY = Math.min(minY, y - r);
      maxY = Math.max(maxY, y + r);
      minZ = Math.min(minZ, z - r);
      maxZ = Math.max(maxZ, z + r);
    }

    shadowCenter.set(0.5 * (minX + maxX), 0.5 * (minY + maxY), 0.5 * (minZ + maxZ));
    const radius =
      0.5 *
      Math.sqrt(
        (maxX - minX) * (maxX - minX) +
          (maxY - minY) * (maxY - minY) +
          (maxZ - minZ) * (maxZ - minZ),
      );
    ssao.fitShadow(shadowCenter, radius * 1.05);

    const dist = camera.position.distanceTo(shadowCenter);
    ssao.shader.uniforms.depthRange.value.set(Math.max(camera.near, dist - radius), dist + radius);
  }
  onResize((w, h) => ssao.setSize(w, h, renderer.getPixelRatio()));

  camera.position.fromArray(opts.camera);
  camera.lookAt(0, 0, 0);

  let assetsReady = false;

  loadEnvMap(opts.assets + opts.env, renderer).then(
    (envMap) => {
      if (!disposed) text.setEnvMap(envMap);
      assetsReady = true;
    },
    () => {
      assetsReady = true;
    },
  );

  let hueFrom = params.hue.peek();
  let hueTo = hueFrom;

  function applyFeel(name) {
    const preset = FEELS[name];
    if (!preset) return;
    batch(() => {
      for (const [key, value] of Object.entries(preset)) params[key].set(value);
    });
  }

  const pointer = new Vector2();
  const raycaster = new Raycaster();
  const pushPlane = new Plane();
  const pushPoint = new Vector3();
  const pushDir = new Vector3();
  const cameraDir = new Vector3();
  let pointerDown = false;
  const burstPoint = new Vector3();
  const burstDir = new Vector3();

  function throwLetters(origin, direction, strength, kick) {
    physics.burst(
      origin,
      direction,
      strength,
      params.clickRadius(),
      params.falloff(),
      params.clickSpin(),
    );
    pulseVelocity += kick;
  }

  let pointerOver = false;
  let pointerOnUI = false;

  function fromScene(e) {
    return e.target === canvas;
  }

  function updatePointer(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pointerWorld() {
    camera.getWorldDirection(cameraDir);
    pushPlane.setFromNormalAndCoplanarPoint(cameraDir, group.position);
    raycaster.setFromCamera(pointer, camera);
    if (!raycaster.ray.intersectPlane(pushPlane, pushPoint)) return false;
    pointerScenePoint.copy(pushPoint);
    pushPoint.sub(group.position).multiplyScalar(1 / (group.scale.x || 1));
    return true;
  }

  on(window, "pointermove", (e) => {
    updatePointer(e);
    pointerOver = fromScene(e);
    if (pointerOver) touched = performance.now();
  });

  on(window, "pointerdown", (e) => {
    pointerOnUI = !fromScene(e);
    if (pointerOnUI) {
      pointerDown = false;
      pointerOver = false;
      return;
    }

    updatePointer(e);
    pointerDown = true;
    touched = performance.now();
  });

  on(window, "pointerup", (e) => {
    if (e.pointerType !== "mouse") pointerOver = false;
    if (pointerOnUI) {
      pointerOnUI = false;
      pointerDown = false;
      return;
    }

    if (pointerDown && running && params.physics() && pointerWorld()) {
      pushDir.copy(raycaster.ray.direction);
      clickCharge = Math.min(clickCharge + 1, MAX_CLICK_CHARGE);
      throwLetters(
        pushPoint,
        pushDir,
        params.clickStrength() * (1 + (clickCharge - 1) * params.clickBuildup()),
        14,
      );
    }
    pointerDown = false;
  });

  on(document, "pointerleave", () => {
    pointerOver = false;
  });

  on(window, "pointercancel", () => {
    pointerOnUI = false;
    pointerDown = false;
  });

  function applyHover(dt) {
    if (!pointerWorld()) return;
    pushDir.copy(raycaster.ray.direction).multiplyScalar(0.25);
    physics.push(
      pushPoint,
      pushDir,
      params.hoverStrength() * dt * 60,
      params.hoverRadius(),
      params.falloff(),
    );
  }

  renderer.info.autoReset = false;

  function syncLightBody() {
    const wanted = params.lightPhysics() && params.cursorLight() && params.physics() && running;

    if (!wanted) {
      if (lightEntry) {
        physics.remove(lightEntry);
        lightEntry = null;
      }
      return;
    }

    if (lightEntry && physics.bodies.includes(lightEntry)) return;

    lightProxy.position
      .copy(cursorLight.position)
      .sub(group.position)
      .multiplyScalar(1 / (group.scale.x || 1));
    const shape = physics.makeSphere(BALL_SIZE / (group.scale.x || 1));
    lightEntry = physics.addBody(lightProxy, shape, params.lightMass(), true);
  }

  function stepPhysics(dt) {
    syncLightBody();

    if (params.physics() && running) {
      text.syncMasses(params.massVariation());

      const holding = pointerDown && !pointerOnUI;
      physics.configure({
        homeStrength: holding ? 0 : params.returnHome(),
        homeTorque: params.returnSpin(),
        idleStrength: params.idle(),
        clusterStrength: params.cluster(),
        clusterRadius: params.clusterRadius(),
        clusterSettle: params.clusterSettle(),
        damping: params.damping(),
        bounce: params.bounce(),
      });
      if (holding) {
        pullPoint
          .copy(cursorLight.position)
          .sub(group.position)
          .multiplyScalar(1 / (group.scale.x || 1));
        physics.pull(pullPoint, params.holdPull(), params.holdRadius());
      } else if (pointerOver) {
        applyHover(dt);
      }
      if (lightEntry) physics.setMass(lightEntry, params.lightMass());
      if (lightEntry && pointerWorld()) {
        // Added: with no pointer on the stage the light waits in front of the word (opts.rest:
        // x and y in the word's own units, z in scene units towards the camera) instead of
        // sitting among the letters at the middle of the page. While the stage is a low band it
        // waits just under the band's lower edge instead (opts.restBand: x in word widths from
        // the word's middle, scene units below the edge, z in scene units): the word is lit from
        // below like footlights and the ball never covers a headline or sits cut on the edge.
        if (pointerOver || holding) {
          lightTarget
            .copy(pointerScenePoint)
            .addScaledVector(raycaster.ray.direction, -params.cursorLightOffset());
        } else {
          const s = group.scale.x || 1;
          // Added (noir): with nobody carrying it, after a pause the light drifts slowly across the
          // words by itself, as the base's own attract mode did, so touch and keyboard can read them.
          const idleFor = (performance.now() - touched) / 1000 - 1.5;
          const drift = opts.attract?.() && idleFor > 0 ? Math.min(idleFor / 3, 1) * (1 - endMix) : 0;
          const tt = performance.now() / 1000;
          const dx = drift * (Math.sin(tt * 0.31) * 0.62 + Math.sin(tt * 0.13) * 0.18 - (opts.rest[0] * 0.8));
          const dy = drift * (Math.sin(tt * 0.23 + 1.3) * 0.38);
          if (frame > 0.7) lightTarget.set((opts.rest[0] + dx) * s, (opts.rest[1] + dy) * s, opts.rest[2]);
          else {
            // the lower edge of what is showing, at the light's own distance from the camera
            const far = camera.position.length();
            const near = far - (opts.restBand[2] * camera.position.z) / far;
            const edge = near * Math.tan((camera.fov * Math.PI) / 360) * frame;
            lightTarget.set((span.x + opts.restBand[0] * span.w) * s, -edge - opts.restBand[1], opts.restBand[2]);
          }
          lightTarget.add(group.position);
        }
        lightTarget.sub(group.position).multiplyScalar(1 / (group.scale.x || 1));
        physics.drive(lightEntry, lightTarget, params.lightFollow());
      }

      physics.step(dt);
    }
  }

  function updateCursorBall(lightOn, dt) {
    cursorBall.visible = lightOn;
    if (!lightOn) {
      ballPrevious.copy(cursorLight.position);
      return;
    }

    cursorBall.position.copy(cursorLight.position);
    ballDelta.subVectors(cursorBall.position, ballPrevious).divideScalar(Math.max(dt, 1e-4));
    ballVelocity.lerp(ballDelta, 1 - Math.pow(1 - BALL_SMOOTH, dt * 60));
    ballPrevious.copy(cursorBall.position);

    const speed = ballVelocity.length();
    const stretch = 1 + Math.min(speed / 6, 3);
    const squash = 1 / Math.sqrt(stretch);
    const size = BALL_SIZE * (1 + pulse) * (1 - endMix);

    if (speed > 1e-5) {
      ballDir.copy(ballVelocity).divideScalar(speed);
      cursorBall.quaternion.setFromUnitVectors(ballUp, ballDir);
    }
    cursorBall.scale.set(size * squash, size * stretch, size * squash);
  }

  function updateKeyLight() {
    const amount = params.backlight();
    keyDir.copy(KEY_HOME);

    if (amount > 0) {
      camera.getWorldDirection(backDir);
      cameraRight.setFromMatrixColumn(camera.matrixWorld, 0);
      backDir.addScaledVector(worldUp, 0.55).addScaledVector(cameraRight, 0.35).normalize();
      keyDir.lerp(backDir, amount).normalize();
    }

    light.position.copy(keyDir).multiplyScalar(10);
    ssao.setLight(keyDir.x, keyDir.y, keyDir.z);
    for (const letter of letters) letter.material.syncLightValues();
  }

  function updateSceneAndPost(dt) {
    for (let left = running ? dt : 0; left > 0; left -= PULSE_STEP) {
      const h = Math.min(left, PULSE_STEP);
      pulseVelocity += (-PULSE_STIFFNESS * pulse - PULSE_DAMPING * pulseVelocity) * h;
      pulse += pulseVelocity * h;
    }

    // Added (noir): at the ending, once the pointer leaves the stage, the carried light goes out
    // and the key comes up low and steady so the name stays readable.
    endMix += ((endOn && !pointerOver && !pointerDown ? 1 : 0) - endMix) * (1 - Math.exp(-dt * 2.6));
    const lightOn = params.cursorLight() && endMix < 0.97;
    cursorLight.intensity = lightOn ? params.cursorLightIntensity() * (1 + pulse * 2) * (1 - endMix) : 0;
    light.intensity = params.keyIntensity() + endMix * (opts.endKey ?? 0);
    cursorLight.distance = params.cursorLightRange();
    cursorLight.color.set(params.cursorLightColor());
    if (lightEntry) {
      cursorLight.position
        .copy(lightProxy.position)
        .multiplyScalar(group.scale.x || 1)
        .add(group.position);
    } else if (lightOn && pointerWorld()) {
      cursorLight.position
        .copy(pointerScenePoint)
        .addScaledVector(raycaster.ray.direction, -params.cursorLightOffset());
    }
    for (const letter of letters) letter.material.syncPointLights();

    updateCursorBall(lightOn, dt);

    renderer.setClearColor(background);

    camera.updateMatrixWorld();
    updateKeyLight();
    ao.pointLightPosition.value.copy(cursorLight.position).applyMatrix4(camera.matrixWorldInverse);
    ao.pointShadowStrength.value = lightOn ? params.cursorShadow() : 0;
    ao.pointShadowSteps.value = Math.round(params.cursorShadowSteps());
    ao.pointShadowThickness.value =
      params.cursorShadowThickness() * Math.max(text.depth * (group.scale.x || 1), 0.05);
    ao.pointShadowSoftness.value = params.cursorShadowSoftness();
    ao.pointShadowRays.value = Math.round(params.cursorShadowRays());
    // The stage ground: the page's paper when one is given, else the Look's own sky and ground.
    ao.backgroundSky.value.copy(paper ?? skyColor);
    ao.backgroundGround.value.copy(paper ?? groundColor);
    setMaxPixelRatio(params.pixelRatio());
    ao.fogDensity.value = params.fogDensity();
    ao.radius.value = params.aoRadius() * renderer.getPixelRatio();
    ao.strength.value = params.aoStrength();
    ao.bias.value = params.aoBias();
    ao.shadowStrength.value = params.shadowStrength();
    ao.shadowRadius.value = params.shadowRadius();
    ao.shadowBias.value = params.shadowBias();

    mb.shutter.value = params.shutter();
    mb.samples.value = Math.round(params.blurSamples());
    mb.maxVelocity.value = params.maxBlur();
    mb.toneMappingExposure.value = params.exposure();
    mb.bloomStrength.value = params.bloom();
    mb.bloomRadius.value = params.bloomRadius();
    ssao.bloom.threshold = params.bloomThreshold();
    ssao.aberrationShader.uniforms.aberration.value = params.chromatic();
    mb.vignette.value = params.vignette();
    mb.dither.value = params.dither();
    ssao.fxaaShader.uniforms.fxaa.value = params.fxaa();

    ao.debugView.value = 0;
    mb.debugView.value = 0;
  }

  // ---- added for this site ----

  // Fit: the base draws at a fixed group scale of 1.4. Here the word is scaled to the part
  // of the stage that is showing (frame, 0 to 1 of the canvas height), so one long word and
  // a two-line name both fill it.

  function measure() {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const letter of letters) {
      if (!letter.geometry.boundingBox) letter.geometry.computeBoundingBox();
      const box = letter.geometry.boundingBox;
      const [x, y] = letter.userData.home;
      minX = Math.min(minX, x + box.min.x);
      maxX = Math.max(maxX, x + box.max.x);
      minY = Math.min(minY, y + box.min.y);
      maxY = Math.max(maxY, y + box.max.y);
    }
    if (isFinite(minX)) {
      span.w = maxX - minX;
      span.h = maxY - minY;
      span.x = 0.5 * (minX + maxX);
    }
  }

  function refit() {
    fitDirty = false;
    const visH = 2 * camera.position.length() * Math.tan((camera.fov * Math.PI) / 360);
    const visW = visH * camera.aspect;
    wantScale = Math.min(
      (visW * opts.fill[0]) / span.w,
      (visH * frame * opts.fill[1]) / span.h,
      opts.maxScale,
    );
  }

  // Feel: while someone is playing, the letters use the lively Feel (opts.feel); left alone for
  // opts.linger ms they change to the resting one (opts.restFeel) so the word stands and reads.
  let activeFeel = opts.feel;
  let appliedFeel = opts.feel;
  let touched = -1e9;
  const throwStrength = FEELS[opts.feel].clickStrength;

  // Words: the current word is thrown apart with the base's burst, the meshes are rebuilt
  // as the next word, and that word is thrown too so it arrives by coming home.
  let shown = [opts.line1, opts.line2];
  let wanted = shown;
  let swapTimer = 0;
  let swapAt = 0;
  let burstOnBuild = false;

  function scatter(strength, kick) {
    for (const letter of letters) {
      burstPoint.copy(letter.position);
      burstDir
        .set(
          letter.position.x + (Math.random() - 0.5) * 0.6,
          letter.position.y + (Math.random() - 0.5) * 0.6,
          (Math.random() - 0.5) * 1.2,
        )
        .normalize();
      physics.burst(burstPoint, burstDir, strength, 0.12, params.falloff(), params.clickSpin());
    }
    pulseVelocity += kick;
  }

  function swap() {
    swapTimer = 0;
    if (disposed || (wanted[0] === shown[0] && wanted[1] === shown[1])) return;
    shown = wanted;
    swapAt = performance.now();
    scatter(throwStrength * 0.5, 14);
    swapTimer = window.setTimeout(() => {
      swapTimer = 0;
      if (disposed) return;
      batch(() => {
        params.line1.set(shown[0]);
        params.line2.set(shown[1]);
      });
      burstOnBuild = true;
      regenerate();
      if (wanted !== shown) queueSwap();
    }, 260);
  }

  function queueSwap() {
    if (swapTimer) return;
    const wait = Math.max(0, 1100 - (performance.now() - swapAt));
    swapTimer = window.setTimeout(swap, wait);
  }

  // Quality steps down one tier when frames are slow, so a weak GPU still gets the toy.
  let tier = TIERS.indexOf(opts.quality);
  let sampled = 0;
  let slow = 0;

  let raf = 0;
  let last = performance.now();
  let ready = false;

  function tick() {
    raf = requestAnimationFrame(tick);
    const now = performance.now();
    const elapsed = (now - last) / 1000;
    last = now;
    renderer.info.reset();

    // The base clamps a frame to MAX_DT, which turns a slow machine into slow motion. Here a
    // slow frame runs several of the base's steps instead, so the letters keep real time.
    const dt = Math.min(elapsed, MAX_DT * 8);
    clickCharge *= Math.exp(-dt / params.buildupDecay());

    if (seenRevision !== revision.peek()) {
      seenRevision = revision.peek();
      measure();
      fitDirty = true;
      if (burstOnBuild) {
        burstOnBuild = false;
        scatter(throwStrength * 0.14, 0);
      }
    }
    const feel =
      pointerOver || pointerDown || now - touched < opts.linger ? activeFeel : opts.restFeel;
    if (feel !== appliedFeel) {
      appliedFeel = feel;
      applyFeel(feel);
    }
    if (fitDirty) refit();
    const s = group.scale.x + (wantScale - group.scale.x) * (1 - Math.exp(-dt * 7));
    group.scale.setScalar(ready ? s : wantScale);

    for (let left = dt; left > 1e-4; left -= MAX_DT) stepPhysics(Math.min(left, MAX_DT));

    const hue = hueFrom + (hueTo - hueFrom) * Easings.OutCubic(blendFactor());
    skyColor.set(params.skyColor());
    groundColor.set(params.groundColor());
    background.copy(groundColor).lerp(skyColor, 0.5);
    bgLight.copy(background);

    text.updateMaterials(hue);

    updateSceneAndPost(dt);

    fitShadow();
    ssao.render(renderer, scene, camera);

    if (assetsReady && letters.length && !ready) {
      ready = true;
      opts.onReady?.();
    }

    if (ready && tier > 0 && sampled < 24) {
      sampled++;
      if (sampled > 4 && elapsed > 0.05) slow++;
      if (sampled === 24) {
        if (slow > 12) {
          tier--;
          applyQuality(TIERS[tier]);
          sampled = 0;
        }
        slow = 0;
      }
    }

    for (const letter of letters) {
      letter.material.uniforms.previousModelViewMatrix.value.multiplyMatrices(
        camera.matrixWorldInverse,
        letter.matrixWorld,
      );
    }

    cursorBall.material.uniforms.previousModelViewMatrix.value.multiplyMatrices(
      camera.matrixWorldInverse,
      cursorBall.matrixWorld,
    );
  }

  function setActive(value) {
    if (value === running) return;
    running = value;
    cancelAnimationFrame(raf);
    if (running && !disposed) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  on(document, "visibilitychange", () => setActive(!document.hidden));
  raf = requestAnimationFrame(tick);

  return {
    setWords(line1, line2) {
      wanted = [line1, line2];
      queueSwap();
    },
    setFrame(value) {
      frame = value;
      fitDirty = true;
    },
    setFeel(name) {
      activeFeel = name;
    },
    setEnd(on) {
      endOn = on;
    },
    throwAll() {
      touched = performance.now();
      scatter(throwStrength * 0.55, 14);
    },
    pulse(count) {
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => {
          pulseVelocity += 10;
        }, i * 420);
      }
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(swapTimer);
      for (const stop of cleanups) stop();
      physics.dispose();
      for (const letter of letters) {
        letter.geometry.dispose();
        letter.material.dispose();
      }
      ssao.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
