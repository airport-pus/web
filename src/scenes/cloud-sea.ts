import * as THREE from 'three';
import { buildAirliner } from './airliner';
import { disposeScene } from './dispose-scene';
import { createMaterial } from './scene-primitives';

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }
`;

// 구름바다를 광선 적분으로 그린다. 노이즈는 3D 텍스처 한 장을 여러 배율로 겹친다.
const cloudFragment = /* glsl */ `
  precision highp float;
  precision highp sampler3D;
  varying vec2 vUv;
  uniform sampler3D uNoise;
  uniform mat4 uInverseProjection, uCameraWorld;
  uniform vec3 uCamera, uSun;
  uniform float uTime;
  uniform int uSteps;
  const float TOP = -2.6, BOTTOM = -15.;

  float density(vec3 p, float fine) {
    p.x += uTime * 2.2;
    p.z += uTime * .4;
    float h = clamp((p.y - BOTTOM) / (TOP - BOTTOM), 0., 1.);
    float n = texture(uNoise, p * vec3(.00135, .0011, .00135) + .13).r * .52
      + texture(uNoise, p * vec3(.0042, .005, .0042) + .3).r * .34
      + mix(.5, texture(uNoise, p * .0125 + vec3(0., uTime * .0005, 0.)).r, .35 + .65 * fine) * .17;
    if (fine > .05) n += ((texture(uNoise, p * .036).r - .5) * .1 + (texture(uNoise, p * .095).r - .5) * .05) * fine;
    // 위로 갈수록 덩어리만 남기고, 바닥은 빈틈없이 채운다.
    return clamp((n - mix(.34, .80, h)) * 7., 0., 1.);
  }

  vec3 sky(vec3 d) {
    float h = clamp(d.y, 0., 1.);
    vec3 c = mix(vec3(.76, .88, .965), vec3(.235, .525, .81), smoothstep(0., .085, h));
    c = mix(c, vec3(.07, .30, .575), smoothstep(.07, .32, h));
    float s = max(dot(d, uSun), 0.);
    return c + vec3(1., .80, .58) * (pow(s, 7.) * .20 + pow(s, 60.) * .22);
  }

  void main() {
    vec4 v = uInverseProjection * vec4(vUv * 2. - 1., 1., 1.);
    vec3 d = normalize((uCameraWorld * vec4(normalize(v.xyz / v.w), 0.)).xyz);
    vec3 color = sky(d);
    if (d.y < -.004) {
      float t = (TOP - uCamera.y) / d.y, end = min((BOTTOM - uCamera.y) / d.y, t + 190.);
      float start = t, jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      vec3 sum = vec3(0.);
      float through = 1., previous = 0.;
      for (int i = 0; i < uSteps; i++) {
        // 가까운 쪽을 촘촘히 잘라 구름 윤곽이 뭉개지지 않게 한다.
        float u = (float(i) + jitter) / float(uSteps);
        float next = (end - start) * u * mix(.35, 1., u);
        float stride = next - previous;
        previous = next;
        t = start + next;
        vec3 p = uCamera + d * t;
        float a = density(p, exp(-t / 70.));
        if (a > .01) {
          float block = density(p + uSun * 1.3, .05) + density(p + uSun * 3.6, .05);
          float h = clamp((p.y - BOTTOM) / (TOP - BOTTOM), 0., 1.);
          float light = exp(-block * 1.15) * .72 + h * .42;
          vec3 lit = mix(vec3(.36, .56, .82), vec3(.80, .885, .965), smoothstep(.05, .5, light));
          lit = mix(lit, vec3(1., .985, .965), smoothstep(.42, .95, light));
          float alpha = 1. - exp(-a * stride * 1.5);
          sum += lit * alpha * through;
          through *= 1. - alpha;
          if (through < .015) break;
        }
      }
      vec3 cloud = sum + through * vec3(.42, .62, .86);
      // 먼 구름은 지평선의 공기색으로 녹인다.
      color = mix(cloud, sky(vec3(d.x, 0., d.z)), 1. - exp(-pow(start / 125., 1.7)));
    }
    gl_FragColor = vec4(color, 1.);
  }
`;

const copyFragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uMap;
  // 낮은 해상도로 그린 구름의 입자를 네 점 평균으로 지운다.
  void main() {
    vec2 e = .75 / vec2(textureSize(uMap, 0));
    vec3 c = texture2D(uMap, vUv + e).rgb + texture2D(uMap, vUv - e).rgb
      + texture2D(uMap, vUv + vec2(e.x, -e.y)).rgb + texture2D(uMap, vUv + vec2(-e.x, e.y)).rgb;
    gl_FragColor = vec4(c * .25, 1.);
  }
`;

function noiseTexture(size = 48) {
  let seed = 20261218;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const data = new Uint8Array(size ** 3);
  for (let i = 0; i < data.length; i++) data[i] = random() * 255;
  const texture = new THREE.Data3DTexture(data, size, size, size);
  texture.format = THREE.RedFormat;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.wrapS = texture.wrapT = texture.wrapR = THREE.RepeatWrapping;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

export function createCloudSea(container: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.autoClear = false;
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 400);
  const sun = new THREE.Vector3(.62, .34, -.52).normalize();

  const noise = noiseTexture();
  const target = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const uniforms = {
    uNoise: { value: noise },
    uInverseProjection: { value: camera.projectionMatrixInverse },
    uCameraWorld: { value: camera.matrixWorld },
    uCamera: { value: camera.position },
    uSun: { value: sun },
    uTime: { value: 0 },
    uSteps: { value: 64 },
  };
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ vertexShader: quadVertex, fragmentShader: cloudFragment, uniforms, depthTest: false, depthWrite: false }),
  );
  const copy = new THREE.Mesh(
    plate.geometry,
    new THREE.ShaderMaterial({ vertexShader: quadVertex, fragmentShader: copyFragment, uniforms: { uMap: { value: target.texture } }, depthTest: false, depthWrite: false }),
  );
  plate.frustumCulled = copy.frustumCulled = false;
  const plateScene = new THREE.Scene().add(plate);
  const copyScene = new THREE.Scene().add(copy);

  const aircraft = buildAirliner({
    white: createMaterial('#f7f9fc', .05, .34),
    blue: createMaterial('#2c7be5', .05, .34),
    navy: createMaterial('#1d3a5c', .2, .3),
    silver: createMaterial('#d3dde8', .2, .4),
    dark: createMaterial('#26323f', .2, .5),
  });
  // 순항 중이므로 바퀴와 지지대는 떼어 낸다.
  for (const part of [...aircraft.children]) {
    if (part.position.y < -.65 && Math.abs(part.position.z - .716) > .001) {
      part.removeFromParent();
      if (part instanceof THREE.Mesh) part.geometry.dispose();
    }
  }
  // 멀리서 회색 판처럼 보이는 출입문도 뺀다.
  for (const part of [...aircraft.children]) {
    if (Math.abs(Math.abs(part.position.x) - .55) < .001 && Math.abs(part.position.y + .015) < .001) part.removeFromParent();
  }
  aircraft.traverse(part => { part.castShadow = part.receiveShadow = false; });
  aircraft.rotation.order = 'YXZ';
  scene.add(aircraft);
  scene.add(new THREE.HemisphereLight('#dcebfb', '#9cc4ee', 1.9));
  const key = new THREE.DirectionalLight('#fff1e0', 2.7);
  // 카메라 쪽 동체와 날개 윗면이 함께 밝도록 빛을 앞쪽으로 당긴다.
  key.position.set(9, 16, 17);
  scene.add(key);

  const aim = new THREE.Vector3();
  let quality = .625;
  let mobile = false;
  function resize() {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    mobile = width < 800;
    renderer.setSize(width, height);
    target.setSize(Math.ceil(width * quality), Math.ceil(height * quality));
    uniforms.uSteps.value = mobile ? 44 : 64;
    camera.aspect = width / height;
    camera.fov = mobile ? 38 : 30;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    resize,
    // 느린 기기에서는 구름 해상도부터 낮춘다.
    lighten() {
      if (quality <= .25) return false;
      quality -= .125;
      resize();
      return true;
    },
    render(time: number, climb: number, pointerX: number, pointerY: number) {
      uniforms.uTime.value = time;
      camera.position.set(pointerX * .9, 1.6 + climb * 2 - pointerY * .35, 27);
      aim.set(pointerX * .3, mobile ? 1.9 : 2.5, 0);
      camera.lookAt(aim);
      camera.updateMatrixWorld();
      const scale = mobile ? .82 : 1.36;
      aircraft.scale.setScalar(scale);
      aircraft.position.set(
        (mobile ? .1 : .6) + climb * 9 + Math.sin(time * .23) * .22,
        (mobile ? -1.5 : -1.55) + climb * 6.5 + Math.sin(time * .41) * .16,
        0,
      );
      aircraft.rotation.set(
        -.12 - climb * .16 + Math.sin(time * .41 + 1.2) * .008,
        0.92 + pointerX * .05,
        .2 + Math.sin(time * .29) * .022 - pointerX * .05,
      );
      renderer.setRenderTarget(target);
      renderer.render(plateScene, camera);
      renderer.setRenderTarget(null);
      renderer.clear();
      renderer.render(copyScene, camera);
      renderer.render(scene, camera);
    },
    dispose() {
      noise.dispose();
      target.dispose();
      for (const mesh of [plate, copy]) { mesh.geometry.dispose(); mesh.material.dispose(); }
      disposeScene(scene, renderer);
    },
  };
}
