export const worldVertex = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const planetVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

/** Rust-and-basalt world with ice caps, drifting cloud and lit settlements at night. */
export const planetFragment = /* glsl */ `
  uniform vec3 uSun;
  uniform float uTime;
  uniform sampler2D uSurface;
  uniform sampler2D uMasks;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    // Textures come from scripts/bake-planet.html; colour is stored as its square root.
    vec3 surface = texture2D(uSurface, vUv).rgb;
    float cities = texture2D(uMasks, vUv).g;
    float cloud = texture2D(uMasks, vec2(vUv.x - uTime * 0.0012, vUv.y)).r;
    vec3 color = mix(surface * surface, vec3(0.72, 0.7, 0.7), cloud * 0.5);

    vec3 n = normalize(vNormalW);
    vec3 view = normalize(cameraPosition - vWorld);
    float light = dot(n, uSun);
    float day = smoothstep(-0.12, 0.55, light);
    float rim = pow(1.0 - max(dot(n, view), 0.0), 3.0);

    vec3 night = vec3(1.0, 0.62, 0.25) * cities * (1.0 - cloud) * smoothstep(0.08, -0.2, light) * 0.9;
    vec3 lit = color * (0.008 + day * 1.05) + night;
    lit += vec3(0.32, 0.68, 1.0) * rim * (0.04 + day * 0.5);
    gl_FragColor = vec4(lit, 1.0);
    #include <colorspace_fragment>
  }
`;

export const atmosphereFragment = /* glsl */ `
  uniform vec3 uSun;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vec3 n = normalize(vNormalW);
    vec3 view = normalize(cameraPosition - vWorld);
    float glow = pow(clamp(-dot(n, view) / 0.55, 0.0, 1.0), 3.2);
    float day = 0.12 + 0.88 * smoothstep(-0.45, 0.6, dot(n, uSun));
    gl_FragColor = vec4(vec3(0.3, 0.66, 1.0) * glow * day, glow * day);
  }
`;
