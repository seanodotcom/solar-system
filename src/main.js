import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import earthTextureUrl from "./assets/earth-gpt-texture.png";
import jupiterTextureUrl from "./assets/jupiter-gpt-texture.png";
import marsTextureUrl from "./assets/mars-gpt-texture.png";
import neptuneTextureUrl from "./assets/neptune-gpt-texture.png";
import saturnTextureUrl from "./assets/saturn-gpt-texture.png";
import sunTextureUrl from "./assets/sun-gpt-texture.png";
import uranusTextureUrl from "./assets/uranus-gpt-texture.png";
import venusTextureUrl from "./assets/venus-gpt-texture.png";
import "./styles.css";

const TAU = Math.PI * 2;
const DAY_RANGE = { min: -1825, max: 1825 };
const DEFAULT_SPEED = 8;
const TEXTURE_WIDTH = 1024;
const TEXTURE_HEIGHT = 512;
const GENERATED_TEXTURE_URLS = {
  Earth: earthTextureUrl,
  Jupiter: jupiterTextureUrl,
  Mars: marsTextureUrl,
  Neptune: neptuneTextureUrl,
  Saturn: saturnTextureUrl,
  Uranus: uranusTextureUrl,
  Venus: venusTextureUrl
};
const BASE_TIMESTAMP = Date.UTC(2026, 4, 5, 12, 0, 0);
const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit"
});

const PLANETS = [
  {
    name: "Mercury",
    kind: "Terrestrial planet",
    color: "#9a8f82",
    accent: "#d2c0a4",
    radiusKm: 2440,
    distanceAU: 0.39,
    orbitRadius: 5.2,
    visualRadius: 0.34,
    orbitalDays: 88,
    rotationHours: 1407.6,
    axialTilt: 0.03,
    phase: 0.4,
    summary: "A cratered iron world that races around the Sun inside the deep inner-system light.",
    facts: ["No substantial atmosphere", "Largest day-night temperature swing", "One solar day lasts 176 Earth days"],
    moons: []
  },
  {
    name: "Venus",
    kind: "Terrestrial planet",
    color: "#d6b16b",
    accent: "#fff0b8",
    radiusKm: 6052,
    distanceAU: 0.72,
    orbitRadius: 7.2,
    visualRadius: 0.62,
    orbitalDays: 224.7,
    rotationHours: -5832.5,
    axialTilt: 177.4,
    phase: 1.6,
    atmosphere: "#f7d083",
    summary: "A bright cloud-wrapped planet with crushing pressure and a slow retrograde spin.",
    facts: ["Hottest planetary surface", "Sulfuric acid cloud decks", "Rotates backward relative to most planets"],
    moons: []
  },
  {
    name: "Earth",
    kind: "Terrestrial planet",
    color: "#2f7ecb",
    accent: "#8be38e",
    radiusKm: 6371,
    distanceAU: 1,
    orbitRadius: 10.2,
    visualRadius: 0.66,
    orbitalDays: 365.25,
    rotationHours: 23.93,
    axialTilt: 23.4,
    phase: 2.6,
    atmosphere: "#70d7ff",
    summary: "A water-rich world with a protective atmosphere and a large stabilizing moon.",
    facts: ["Only known world with surface oceans", "Magnetosphere deflects solar wind", "Axial tilt drives the seasons"],
    moons: [
      {
        name: "Moon",
        kind: "Natural satellite",
        color: "#b9b6aa",
        accent: "#efe9d8",
        radiusKm: 1737,
        visualRadius: 0.17,
        orbitRadius: 1.35,
        orbitalDays: 27.3,
        rotationHours: 655.7,
        phase: 0.2,
        summary: "Earth's tidally locked companion, bright with impact basins and ancient highlands.",
        facts: ["Tidal locking keeps one face Earthward", "Drives most ocean tides", "Average distance is 384,400 km"]
      }
    ]
  },
  {
    name: "Mars",
    kind: "Terrestrial planet",
    color: "#c7603c",
    accent: "#ffc0a0",
    radiusKm: 3390,
    distanceAU: 1.52,
    orbitRadius: 13.6,
    visualRadius: 0.48,
    orbitalDays: 687,
    rotationHours: 24.6,
    axialTilt: 25.2,
    phase: 3.7,
    summary: "A cold desert planet marked by rust-colored dust, polar caps, and giant volcanic terrain.",
    facts: ["Home to Olympus Mons", "Thin carbon dioxide atmosphere", "Evidence of ancient liquid water"],
    moons: [
      {
        name: "Phobos",
        kind: "Natural satellite",
        color: "#8a7b6b",
        accent: "#c8b69a",
        radiusKm: 11,
        visualRadius: 0.08,
        orbitRadius: 0.86,
        orbitalDays: 0.32,
        rotationHours: 7.65,
        phase: 0.7,
        summary: "A small, dark moon orbiting so quickly it rises twice in a Martian day.",
        facts: ["Orbits inside synchronous altitude", "Slowly spiraling toward Mars", "Likely a rubble-pile body"]
      },
      {
        name: "Deimos",
        kind: "Natural satellite",
        color: "#a18f78",
        accent: "#d9c3a2",
        radiusKm: 6,
        visualRadius: 0.06,
        orbitRadius: 1.18,
        orbitalDays: 1.26,
        rotationHours: 30.3,
        phase: 3.2,
        summary: "The smaller Martian moon, faint and distant compared with fast-moving Phobos.",
        facts: ["Dark, carbon-rich surface", "Nearly circular orbit", "Only about 12 km across"]
      }
    ]
  },
  {
    name: "Jupiter",
    kind: "Gas giant",
    color: "#d7b28a",
    accent: "#f6dbc0",
    radiusKm: 69911,
    distanceAU: 5.2,
    orbitRadius: 21.5,
    visualRadius: 1.72,
    orbitalDays: 4332.6,
    rotationHours: 9.93,
    axialTilt: 3.1,
    phase: 4.2,
    gas: true,
    summary: "The largest planet, a banded giant whose gravity shapes much of the outer solar system.",
    facts: ["Great Red Spot is a long-lived storm", "More massive than all other planets combined", "Powerful radiation belts"],
    moons: [
      {
        name: "Io",
        kind: "Galilean moon",
        color: "#e6c85d",
        accent: "#fff1a6",
        radiusKm: 1821,
        visualRadius: 0.13,
        orbitRadius: 2.45,
        orbitalDays: 1.77,
        rotationHours: 42.5,
        phase: 0.1,
        summary: "The most volcanically active world in the solar system.",
        facts: ["Tidal heating powers eruptions", "Sulfur paints the surface", "Innermost Galilean moon"]
      },
      {
        name: "Europa",
        kind: "Galilean moon",
        color: "#d9d4c6",
        accent: "#93c9ff",
        radiusKm: 1561,
        visualRadius: 0.12,
        orbitRadius: 3.05,
        orbitalDays: 3.55,
        rotationHours: 85.2,
        phase: 1.6,
        summary: "A fractured ice shell likely hiding a global saltwater ocean.",
        facts: ["Strong astrobiology target", "Very smooth ice surface", "Tidally flexed by Jupiter"]
      },
      {
        name: "Ganymede",
        kind: "Galilean moon",
        color: "#9d9282",
        accent: "#ddd4c7",
        radiusKm: 2634,
        visualRadius: 0.17,
        orbitRadius: 3.7,
        orbitalDays: 7.15,
        rotationHours: 171.7,
        phase: 2.8,
        summary: "The largest moon in the solar system, bigger than Mercury.",
        facts: ["Has its own magnetic field", "Mixed bright and dark terrain", "Likely subsurface ocean"]
      },
      {
        name: "Callisto",
        kind: "Galilean moon",
        color: "#706a61",
        accent: "#c0b6a8",
        radiusKm: 2410,
        visualRadius: 0.16,
        orbitRadius: 4.45,
        orbitalDays: 16.7,
        rotationHours: 400.5,
        phase: 4.1,
        summary: "An ancient cratered moon preserving a long record of outer-system impacts.",
        facts: ["Heavily cratered surface", "Low geological activity", "Outer Galilean moon"]
      }
    ]
  },
  {
    name: "Saturn",
    kind: "Gas giant",
    color: "#d9c188",
    accent: "#fff0c2",
    radiusKm: 58232,
    distanceAU: 9.58,
    orbitRadius: 30,
    visualRadius: 1.46,
    orbitalDays: 10759,
    rotationHours: 10.7,
    axialTilt: 26.7,
    phase: 5,
    gas: true,
    rings: true,
    summary: "A pale giant encircled by bright icy rings and a family of complex moons.",
    facts: ["Least dense planet", "Ring particles are mostly ice", "Titan has a thick nitrogen atmosphere"],
    moons: [
      {
        name: "Titan",
        kind: "Natural satellite",
        color: "#d89a48",
        accent: "#ffd08a",
        radiusKm: 2575,
        visualRadius: 0.18,
        orbitRadius: 2.8,
        orbitalDays: 15.95,
        rotationHours: 382.8,
        phase: 2.2,
        atmosphere: "#f0a747",
        summary: "A haze-covered moon with methane weather, lakes, and organic chemistry.",
        facts: ["Thick nitrogen atmosphere", "Methane and ethane lakes", "Larger than Mercury"]
      },
      {
        name: "Enceladus",
        kind: "Natural satellite",
        color: "#e7edf0",
        accent: "#ffffff",
        radiusKm: 252,
        visualRadius: 0.09,
        orbitRadius: 2.15,
        orbitalDays: 1.37,
        rotationHours: 32.9,
        phase: 4.9,
        summary: "A bright icy moon venting water-rich plumes from its south pole.",
        facts: ["Subsurface ocean evidence", "High albedo ice", "Feeds Saturn's E ring"]
      }
    ]
  },
  {
    name: "Uranus",
    kind: "Ice giant",
    color: "#83d2d7",
    accent: "#c9fbff",
    radiusKm: 25362,
    distanceAU: 19.2,
    orbitRadius: 39,
    visualRadius: 1.05,
    orbitalDays: 30687,
    rotationHours: -17.2,
    axialTilt: 97.8,
    phase: 5.8,
    gas: true,
    summary: "A blue-green ice giant tipped dramatically onto its side as it travels around the Sun.",
    facts: ["Extreme axial tilt", "Methane gives its cyan color", "Faint ring system"],
    moons: [
      {
        name: "Titania",
        kind: "Natural satellite",
        color: "#958f8b",
        accent: "#ded8d0",
        radiusKm: 789,
        visualRadius: 0.11,
        orbitRadius: 1.95,
        orbitalDays: 8.71,
        rotationHours: 209,
        phase: 3.4,
        summary: "The largest Uranian moon, marked by canyons and impact basins.",
        facts: ["Icy-rocky composition", "Tidally locked", "Discovered by William Herschel"]
      }
    ]
  },
  {
    name: "Neptune",
    kind: "Ice giant",
    color: "#315bd0",
    accent: "#8fb2ff",
    radiusKm: 24622,
    distanceAU: 30.05,
    orbitRadius: 47,
    visualRadius: 1,
    orbitalDays: 60190,
    rotationHours: 16.1,
    axialTilt: 28.3,
    phase: 0.9,
    gas: true,
    summary: "A deep-blue ice giant with supersonic winds and a distant captured moon.",
    facts: ["Fastest planetary winds", "Discovered by mathematical prediction", "One orbit takes about 165 Earth years"],
    moons: [
      {
        name: "Triton",
        kind: "Natural satellite",
        color: "#c9c6bd",
        accent: "#f0ece0",
        radiusKm: 1353,
        visualRadius: 0.14,
        orbitRadius: 2.1,
        orbitalDays: -5.88,
        rotationHours: -141,
        phase: 5.1,
        summary: "A retrograde moon likely captured from the Kuiper Belt.",
        facts: ["Nitrogen geysers observed", "Retrograde orbit", "Thin nitrogen atmosphere"]
      }
    ]
  }
];

const canvas = document.querySelector("#scene");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance"
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030304);
scene.fog = new THREE.FogExp2(0x030304, 0.006);

const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.08, 420);
camera.position.set(0, 15, 38);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enablePan = true;
controls.panSpeed = 0.72;
controls.rotateSpeed = 0.55;
controls.zoomSpeed = 0.82;
controls.minDistance = 2.2;
controls.maxDistance = 115;
controls.target.set(0, 0, 0);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const clock = new THREE.Clock();
const systemRoot = new THREE.Group();
scene.add(systemRoot);

const bodies = new Map();
const selectableMeshes = [];
let simDay = 0;
let timeSpeed = DEFAULT_SPEED;
let previousSpeed = DEFAULT_SPEED;
let selectedBody = null;
let cameraFlight = null;
let viewMode = "freeform";
let trackingTarget = null;
let lastTrackingWorld = new THREE.Vector3();
let lastTrackingParentDirection = new THREE.Vector3();
let hovering = false;

const ui = {
  inspector: document.querySelector(".inspector"),
  bodyType: document.querySelector("#body-type"),
  bodyName: document.querySelector("#body-name"),
  bodySummary: document.querySelector("#body-summary"),
  bodyRadius: document.querySelector("#body-radius"),
  bodyOrbit: document.querySelector("#body-orbit"),
  bodyYear: document.querySelector("#body-year"),
  bodyMoons: document.querySelector("#body-moons"),
  bodyFacts: document.querySelector("#body-facts"),
  closeInspector: document.querySelector("#close-inspector"),
  bodyRail: document.querySelector(".body-rail"),
  viewButtons: document.querySelectorAll("[data-view]"),
  rewind: document.querySelector("#rewind"),
  play: document.querySelector("#play"),
  fastForward: document.querySelector("#fast-forward"),
  timeSlider: document.querySelector("#time-slider"),
  dateLabel: document.querySelector("#date-label"),
  deltaLabel: document.querySelector("#delta-label"),
  speedLabel: document.querySelector("#speed-label")
};

initLights();
initStarfields();
initSun();
initPlanets();
initHud();
setView("freeform", false);
selectBody(bodies.get("Earth"), { fly: false, reveal: true });
animate();

function initLights() {
  scene.add(new THREE.AmbientLight(0x3c4650, 1.85));

  const sunLight = new THREE.PointLight(0xffdeb0, 620, 160, 1.25);
  sunLight.position.set(0, 0, 0);
  systemRoot.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x7bdcff, 1.2);
  rimLight.position.set(-24, 18, 20);
  scene.add(rimLight);
}

function initStarfields() {
  scene.add(createStarLayer(1500, 130, 0.026, 0xffffff, 0.82));
  scene.add(createStarLayer(650, 210, 0.045, 0x9fd8ff, 0.54));
  scene.add(createDustBand());
}

function createStarLayer(count, radius, size, color, opacity) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const base = new THREE.Color(color);
  const warm = new THREE.Color(0xffd6a0);
  const cool = new THREE.Color(0xb8d7ff);

  for (let i = 0; i < count; i += 1) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * TAU;
    const r = radius * (0.82 + Math.random() * 0.28);
    const index = i * 3;
    positions[index] = r * Math.sin(phi) * Math.cos(theta);
    positions[index + 1] = r * Math.cos(phi);
    positions[index + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = Math.random() > 0.58 ? warm : cool;
    base.clone().lerp(tint, Math.random() * 0.42).toArray(colors, index);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size,
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      sizeAttenuation: true
    })
  );
}

function createDustBand() {
  const count = 900;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const colorA = new THREE.Color(0xffb46b);
  const colorB = new THREE.Color(0x6dd9ff);

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * TAU;
    const radius = 48 + Math.random() * 80;
    const index = i * 3;
    positions[index] = Math.cos(angle) * radius;
    positions[index + 1] = (Math.random() - 0.5) * 9;
    positions[index + 2] = Math.sin(angle) * radius;
    colorA.clone().lerp(colorB, Math.random()).toArray(colors, index);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    })
  );
}

function initSun() {
  const texture = createImageTexture(sunTextureUrl);
  const sunMaterial = new THREE.MeshBasicMaterial({ map: texture, color: 0xffcf75 });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(2.25, 96, 48), sunMaterial);
  sun.name = "Sun";
  sun.userData.spinRate = 0.07;
  systemRoot.add(sun);

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createRadialTexture("#ffd27a", "#f0612f"),
      color: 0xffb347,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  halo.scale.set(12, 12, 1);
  systemRoot.add(halo);

  bodies.set("Sun", {
    name: "Sun",
    kind: "Star",
    radiusKm: 696340,
    distanceAU: 0,
    orbitalDays: 0,
    visualRadius: 2.25,
    summary: "The central star holding the planetary system together with light, heat, and gravity.",
    facts: ["Contains 99.8 percent of system mass", "Fusion converts hydrogen into helium", "Light reaches Earth in about 8 minutes"],
    group: sun,
    mesh: sun,
    moons: PLANETS.length,
    isSun: true
  });
  sun.userData.body = bodies.get("Sun");
  selectableMeshes.push(sun);
}

function initPlanets() {
  for (const planet of PLANETS) {
    const orbitLine = createOrbitLine(planet.orbitRadius, planet.accent, 0.22);
    systemRoot.add(orbitLine);

    const group = new THREE.Group();
    group.name = `${planet.name} orbit position`;
    systemRoot.add(group);

    const axialGroup = new THREE.Group();
    axialGroup.rotation.z = THREE.MathUtils.degToRad(planet.axialTilt);
    group.add(axialGroup);

    const geometry = new THREE.SphereGeometry(planet.visualRadius, 96, 48);
    const material = createBodyMaterial(planet);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = planet.name;
    axialGroup.add(mesh);

    const body = {
      ...planet,
      group,
      axialGroup,
      mesh,
      orbitLine,
      moonRefs: []
    };
    bodies.set(planet.name, body);
    mesh.userData.body = body;
    selectableMeshes.push(mesh);

    if (planet.atmosphere) {
      const atmosphere = createAtmosphere(planet);
      axialGroup.add(atmosphere);
    }

    if (planet.rings) {
      group.add(createSaturnRings(planet));
    }

    for (const moon of planet.moons) {
      const moonRef = createMoon(moon, body);
      body.moonRefs.push(moonRef);
      bodies.set(moon.name, moonRef);
    }
  }

  updateCelestialPositions(0);
}

function createMoon(moon, parentBody) {
  const orbitLine = createOrbitLine(moon.orbitRadius, moon.accent, 0.3);
  orbitLine.scale.y = 1;
  parentBody.group.add(orbitLine);

  const group = new THREE.Group();
  parentBody.group.add(group);

  const axialGroup = new THREE.Group();
  group.add(axialGroup);

  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(moon.visualRadius, 48, 24),
    createBodyMaterial({ ...moon, gas: false, isMoon: true })
  );
  mesh.name = moon.name;
  axialGroup.add(mesh);

  const ref = {
    ...moon,
    parent: parentBody,
    group,
    axialGroup,
    mesh,
    orbitLine,
    moonRefs: [],
    distanceAU: 0,
    moons: 0
  };

  if (moon.atmosphere) {
    axialGroup.add(createAtmosphere({ ...moon, visualRadius: moon.visualRadius * 1.04 }));
  }

  mesh.userData.body = ref;
  selectableMeshes.push(mesh);
  return ref;
}

function createOrbitLine(radius, color, opacity) {
  const points = [];
  const segments = 256;
  for (let i = 0; i <= segments; i += 1) {
    const angle = (i / segments) * TAU;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity,
    depthWrite: false
  });
  return new THREE.LineLoop(geometry, material);
}

function createAtmosphere(body) {
  return new THREE.Mesh(
    new THREE.SphereGeometry(body.visualRadius * 1.065, 48, 24),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(body.atmosphere),
      transparent: true,
      opacity: body.name === "Venus" ? 0.18 : 0.13,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
}

function createSaturnRings(planet) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
  gradient.addColorStop(0, "rgba(255,255,255,0)");
  gradient.addColorStop(0.18, "rgba(216,191,133,0.36)");
  gradient.addColorStop(0.34, "rgba(255,244,204,0.66)");
  gradient.addColorStop(0.48, "rgba(141,119,86,0.24)");
  gradient.addColorStop(0.62, "rgba(255,236,184,0.58)");
  gradient.addColorStop(0.82, "rgba(198,163,107,0.28)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(planet.visualRadius * 1.35, planet.visualRadius * 2.25, 160),
    new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82,
      depthWrite: false
    })
  );
  ring.rotation.x = Math.PI / 2;
  ring.rotation.z = THREE.MathUtils.degToRad(planet.axialTilt);
  return ring;
}

function createBodyMaterial(body) {
  const maps = createPlanetMaps(body);
  const isRocky = !body.gas;

  return new THREE.MeshStandardMaterial({
    map: maps.color,
    bumpMap: isRocky ? maps.height : null,
    bumpScale: body.name === "Earth" ? 0.018 : isRocky ? 0.032 : 0,
    roughnessMap: maps.roughness,
    roughness: body.gas ? 0.82 : 0.96,
    metalness: 0,
    emissive: new THREE.Color(body.color).multiplyScalar(body.gas ? 0.045 : 0.025)
  });
}

function createPlanetMaps(body) {
  const seed = hashString(body.name);
  const random = mulberry32(seed);
  const generatedTextureUrl = GENERATED_TEXTURE_URLS[body.name];
  const base = new THREE.Color(body.color);
  const accent = new THREE.Color(body.accent || body.color).lerp(new THREE.Color("#ffffff"), 0.16);
  let colorTexture;

  if (generatedTextureUrl) {
    colorTexture = createImageTexture(generatedTextureUrl);
  } else {
    const canvas = createTextureCanvas();
    const ctx = canvas.getContext("2d");

    if (body.name === "Earth") {
      drawEarth(ctx, random);
    } else if (body.gas) {
      drawGasGiant(ctx, random, base, accent, body.name);
    } else if (body.name === "Sun") {
      drawSun(ctx, random);
    } else {
      drawRockyWorld(ctx, random, base, accent, body.name);
    }

    colorTexture = createCanvasTexture(canvas, true);
  }

  const heightCanvas = createTextureCanvas();
  drawHeightMap(heightCanvas.getContext("2d"), mulberry32(seed ^ 0x9e3779b9), body);

  const roughnessCanvas = createTextureCanvas();
  drawRoughnessMap(roughnessCanvas.getContext("2d"), mulberry32(seed ^ 0x85ebca6b), body);

  return {
    color: colorTexture,
    height: createCanvasTexture(heightCanvas),
    roughness: createCanvasTexture(roughnessCanvas)
  };
}

function createTextureCanvas(width = TEXTURE_WIDTH, height = TEXTURE_HEIGHT) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function createCanvasTexture(canvas, colorManaged = false) {
  const texture = new THREE.CanvasTexture(canvas);
  if (colorManaged) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  texture.needsUpdate = true;
  return texture;
}

function createImageTexture(url) {
  const texture = new THREE.TextureLoader().load(url);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

function createSunTexture() {
  const canvas = createTextureCanvas();
  const ctx = canvas.getContext("2d");
  drawSun(ctx, mulberry32(1001));
  return createCanvasTexture(canvas, true);
}

function createRadialTexture(inner, outer) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.34, outer);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawEarth(ctx, random) {
  const { width, height } = ctx.canvas;
  const ocean = ctx.createLinearGradient(0, 0, 0, height);
  ocean.addColorStop(0, "#184d91");
  ocean.addColorStop(0.42, "#2677bf");
  ocean.addColorStop(0.58, "#155c9d");
  ocean.addColorStop(1, "#0d315d");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, width, height);

  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#6ec4d6";
  for (let i = 0; i < 42; i += 1) {
    drawBlob(ctx, random() * width, random() * height, 42 + random() * 120, 4 + random() * 16, 7, random);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  for (let i = 0; i < 18; i += 1) {
    const x = random() * width;
    const y = height * (0.18 + random() * 0.64);
    const landWidth = width * (0.08 + random() * 0.16);
    const landHeight = height * (0.06 + random() * 0.16);
    drawBlob(ctx, x, y, landWidth, landHeight, 10 + Math.floor(random() * 9), random);
    ctx.fillStyle = i % 4 === 0 ? "#c6b15f" : i % 3 === 0 ? "#6f9448" : "#3e8f58";
    ctx.fill();

    ctx.globalAlpha = 0.38;
    ctx.strokeStyle = "#e5d59a";
    ctx.lineWidth = 1 + random() * 1.7;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = "rgba(245,249,250,0.92)";
  drawPolarCap(ctx, 0, height * 0.055, width, height * 0.16, random);
  drawPolarCap(ctx, 0, height * 0.945, width, height * 0.16, random);

  ctx.globalAlpha = 0.46;
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 48; i += 1) {
    const x = random() * width;
    const y = height * (0.08 + random() * 0.84);
    drawBlob(ctx, x, y, width * (0.035 + random() * 0.12), height * (0.008 + random() * 0.025), 6, random);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  addTextureGrain(ctx, random, 0.055);
}

function drawGasGiant(ctx, random, base, accent, name) {
  const { width, height } = ctx.canvas;
  let y = 0;
  const bandCount = name === "Jupiter" ? 24 : name === "Saturn" ? 20 : 15;

  for (let i = 0; i < bandCount; i += 1) {
    const bandHeight = height / bandCount + (random() - 0.5) * height * 0.045;
    const color = base.clone().lerp(accent, random() * 0.55);
    if (name === "Jupiter" && i % 3 === 0) color.lerp(new THREE.Color("#7f5a46"), 0.28);
    if (name === "Saturn" && i % 4 === 0) color.lerp(new THREE.Color("#755f45"), 0.14);
    if (name === "Neptune" || name === "Uranus") color.lerp(new THREE.Color("#ffffff"), i % 2 ? 0.08 : 0.18);

    ctx.fillStyle = `#${color.getHexString()}`;
    ctx.fillRect(0, y, width, bandHeight + 2);

    ctx.globalAlpha = 0.12 + random() * 0.2;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, y + bandHeight * random(), width, 1 + random() * 5);
    ctx.globalAlpha = 1;
    y += bandHeight;
  }

  for (let i = 0; i < 68; i += 1) {
    ctx.globalAlpha = 0.055 + random() * 0.16;
    ctx.strokeStyle = random() > 0.5 ? "#ffffff" : "#2c1b12";
    ctx.lineWidth = 1 + random() * 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawFlowingLine(ctx, random() * height, random, {
      amplitude: height * (0.012 + random() * 0.024),
      frequency: 0.009 + random() * 0.012,
      step: 84,
      drift: (random() - 0.5) * height * 0.04
    });
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  if (name === "Jupiter") {
    const stormX = width * 0.66;
    const stormY = height * 0.55;
    const storm = ctx.createRadialGradient(stormX, stormY, 8, stormX, stormY, width * 0.075);
    storm.addColorStop(0, "#ffe6cf");
    storm.addColorStop(0.42, "#c9674c");
    storm.addColorStop(1, "rgba(120,56,42,0)");
    ctx.fillStyle = storm;
    ctx.beginPath();
    ctx.ellipse(stormX, stormY, width * 0.082, height * 0.07, -0.13, 0, TAU);
    ctx.fill();
  } else if (name === "Neptune") {
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = "#08285f";
    ctx.beginPath();
    ctx.ellipse(width * 0.42, height * 0.46, width * 0.05, height * 0.025, -0.2, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  addTextureGrain(ctx, random, 0.035);
}

function drawRockyWorld(ctx, random, base, accent, name) {
  const { width, height } = ctx.canvas;
  if (name === "Venus") {
    drawVenusCloudDeck(ctx, random, base, accent);
    return;
  }

  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, `#${accent.clone().lerp(base, 0.35).getHexString()}`);
  gradient.addColorStop(0.55, `#${base.getHexString()}`);
  gradient.addColorStop(1, `#${base.clone().multiplyScalar(0.56).getHexString()}`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  if (name === "Moon") drawLunarMaria(ctx, random);
  if (name === "Mars") drawMarsFeatures(ctx, random);
  if (name === "Io") drawIoVolcanics(ctx, random);
  if (name === "Europa") drawEuropaCracks(ctx, random);
  if (name === "Titan") drawTitanHaze(ctx, random);
  if (name === "Ganymede" || name === "Callisto") drawIcyMottling(ctx, random, name);

  const craterCount = name === "Mercury" || name === "Moon" ? 62 : 34;
  for (let i = 0; i < craterCount; i += 1) {
    const radius = 3 + random() * (name === "Phobos" || name === "Deimos" ? width * 0.03 : width * 0.027);
    drawCrater(ctx, random() * width, random() * height, radius, random);
  }

  ctx.globalAlpha = 0.18;
  ctx.fillStyle = `#${accent.getHexString()}`;
  for (let i = 0; i < 16; i += 1) {
    drawBlob(ctx, random() * width, random() * height, width * (0.03 + random() * 0.1), height * (0.015 + random() * 0.1), 6, random);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  addTextureGrain(ctx, random, 0.075);
}

function drawSun(ctx, random) {
  const { width, height } = ctx.canvas;
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#fff5bc");
  gradient.addColorStop(0.45, "#ffbd50");
  gradient.addColorStop(1, "#e45b2e");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 82; i += 1) {
    ctx.globalAlpha = 0.12 + random() * 0.22;
    ctx.strokeStyle = random() > 0.5 ? "#fff4b8" : "#ca3c22";
    ctx.lineWidth = 1 + random() * 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawFlowingLine(ctx, random() * height, random, {
      amplitude: height * (0.014 + random() * 0.04),
      frequency: 0.012 + random() * 0.016,
      step: 72,
      drift: (random() - 0.5) * height * 0.05
    });
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawVenusCloudDeck(ctx, random, base, accent) {
  const { width, height } = ctx.canvas;
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#fff0b8");
  gradient.addColorStop(0.42, `#${accent.getHexString()}`);
  gradient.addColorStop(1, `#${base.clone().multiplyScalar(0.78).getHexString()}`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 78; i += 1) {
    ctx.globalAlpha = 0.075 + random() * 0.18;
    ctx.strokeStyle = random() > 0.45 ? "#fff8d8" : "#9f743d";
    ctx.lineWidth = 2 + random() * 7;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawFlowingLine(ctx, random() * height, random, {
      amplitude: height * (0.018 + random() * 0.03),
      frequency: 0.008 + random() * 0.012,
      step: 88,
      drift: (random() - 0.5) * height * 0.06
    });
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  addTextureGrain(ctx, random, 0.035);
}

function drawMarsFeatures(ctx, random) {
  const { width, height } = ctx.canvas;
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = "#6e2e23";
  for (let i = 0; i < 11; i += 1) {
    drawBlob(ctx, random() * width, height * (0.32 + random() * 0.46), width * (0.06 + random() * 0.18), height * (0.025 + random() * 0.08), 9, random);
    ctx.fill();
  }
  ctx.globalAlpha = 0.86;
  ctx.fillStyle = "#f1e5d2";
  drawPolarCap(ctx, 0, height * 0.08, width, height * 0.11, random);
  drawPolarCap(ctx, 0, height * 0.92, width, height * 0.1, random);
  ctx.globalAlpha = 1;
}

function drawLunarMaria(ctx, random) {
  const { width, height } = ctx.canvas;
  ctx.globalAlpha = 0.34;
  ctx.fillStyle = "#5f5d58";
  for (let i = 0; i < 8; i += 1) {
    drawBlob(ctx, random() * width, height * (0.24 + random() * 0.52), width * (0.05 + random() * 0.08), height * (0.04 + random() * 0.08), 10, random);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawIoVolcanics(ctx, random) {
  const { width, height } = ctx.canvas;
  for (let i = 0; i < 28; i += 1) {
    const x = random() * width;
    const y = random() * height;
    const plume = ctx.createRadialGradient(x, y, 1, x, y, width * (0.012 + random() * 0.018));
    plume.addColorStop(0, "#24140a");
    plume.addColorStop(0.35, "#bc4a24");
    plume.addColorStop(1, "rgba(255,221,85,0)");
    ctx.fillStyle = plume;
    ctx.beginPath();
    ctx.arc(x, y, width * 0.035, 0, TAU);
    ctx.fill();
  }
}

function drawEuropaCracks(ctx, random) {
  const { width, height } = ctx.canvas;
  ctx.globalAlpha = 0.48;
  for (let i = 0; i < 22; i += 1) {
    ctx.strokeStyle = random() > 0.35 ? "#8c6f5b" : "#74a8d2";
    ctx.lineWidth = 1 + random() * 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawFlowingLine(ctx, random() * height, random, {
      amplitude: height * (0.012 + random() * 0.018),
      frequency: 0.006 + random() * 0.009,
      step: 96,
      drift: (random() - 0.5) * height * 0.09
    });
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawTitanHaze(ctx, random) {
  const { width, height } = ctx.canvas;
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = "#ffd18a";
  for (let i = 0; i < 30; i += 1) {
    drawBlob(ctx, random() * width, random() * height, width * (0.04 + random() * 0.12), height * (0.012 + random() * 0.04), 6, random);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawIcyMottling(ctx, random, name) {
  const { width, height } = ctx.canvas;
  ctx.globalAlpha = name === "Callisto" ? 0.34 : 0.22;
  ctx.fillStyle = name === "Callisto" ? "#3c3834" : "#d7d1c5";
  for (let i = 0; i < 46; i += 1) {
    drawBlob(ctx, random() * width, random() * height, width * (0.01 + random() * 0.04), height * (0.01 + random() * 0.04), 7, random);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawPolarCap(ctx, x, y, width, height, random) {
  drawBlob(ctx, x + width * 0.5, y, width * (0.88 + random() * 0.16), height, 18, random);
  ctx.fill();
}

function drawCrater(ctx, x, y, radius, random) {
  ctx.globalAlpha = 0.14 + random() * 0.22;
  const gradient = ctx.createRadialGradient(x - radius * 0.16, y - radius * 0.18, radius * 0.08, x, y, radius);
  gradient.addColorStop(0, "rgba(255,255,255,0.46)");
  gradient.addColorStop(0.54, "rgba(0,0,0,0.05)");
  gradient.addColorStop(1, "rgba(0,0,0,0.42)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(x, y, radius * (0.76 + random() * 0.45), radius * (0.45 + random() * 0.45), random() * Math.PI, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawFlowingLine(ctx, y, random, options = {}) {
  const { width } = ctx.canvas;
  const amplitude = options.amplitude ?? 10;
  const frequency = options.frequency ?? 0.01;
  const phase = random() * TAU;
  const secondaryPhase = random() * TAU;
  const drift = options.drift ?? 0;
  const step = options.step ?? 80;
  const start = -step;
  const end = width + step;
  const points = [];

  for (let x = start; x <= end; x += step) {
    const progress = (x - start) / (end - start);
    const wave =
      Math.sin(x * frequency + phase) * amplitude +
      Math.sin(x * frequency * 0.37 + secondaryPhase) * amplitude * 0.42;
    points.push({ x, y: y + wave + (progress - 0.5) * drift });
  }

  drawSmoothPath(ctx, points);
}

function drawSmoothPath(ctx, points) {
  if (points.length < 2) return;

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i].x + points[i + 1].x) * 0.5;
    const midY = (points[i].y + points[i + 1].y) * 0.5;
    ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last.x, last.y);
}

function drawHeightMap(ctx, random, body) {
  const { width, height } = ctx.canvas;
  const base = body.gas ? 120 : body.name === "Earth" ? 108 : 136;
  ctx.fillStyle = `rgb(${base},${base},${base})`;
  ctx.fillRect(0, 0, width, height);

  if (body.gas) {
    for (let i = 0; i < 22; i += 1) {
      const value = 112 + Math.floor(random() * 34);
      ctx.fillStyle = `rgb(${value},${value},${value})`;
      ctx.fillRect(0, random() * height, width, 1 + random() * height * 0.03);
    }
    return;
  }

  if (body.name === "Earth") {
    ctx.globalAlpha = 0.46;
    ctx.fillStyle = "rgb(172,172,172)";
    for (let i = 0; i < 18; i += 1) {
      drawBlob(ctx, random() * width, height * (0.18 + random() * 0.64), width * (0.08 + random() * 0.16), height * (0.06 + random() * 0.16), 10, random);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else {
    const count = body.name === "Moon" || body.name === "Mercury" ? 92 : 44;
    for (let i = 0; i < count; i += 1) {
      const x = random() * width;
      const y = random() * height;
      const radius = 3 + random() * width * 0.028;
      const gradient = ctx.createRadialGradient(x, y, radius * 0.12, x, y, radius);
      gradient.addColorStop(0, "rgb(170,170,170)");
      gradient.addColorStop(0.55, "rgb(112,112,112)");
      gradient.addColorStop(1, "rgb(156,156,156)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
    }
  }

  addTextureGrain(ctx, random, body.name === "Earth" ? 0.045 : 0.085);
}

function drawRoughnessMap(ctx, random, body) {
  const { width, height } = ctx.canvas;
  const base = body.gas ? 196 : body.name === "Earth" ? 150 : 226;
  ctx.fillStyle = `rgb(${base},${base},${base})`;
  ctx.fillRect(0, 0, width, height);

  if (body.name === "Earth") {
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = "rgb(92,92,92)";
    for (let i = 0; i < 24; i += 1) {
      drawBlob(ctx, random() * width, random() * height, width * (0.05 + random() * 0.14), height * (0.025 + random() * 0.09), 8, random);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  addTextureGrain(ctx, random, body.gas ? 0.025 : 0.055);
}

function drawBlob(ctx, cx, cy, width, height, points, random) {
  const vertices = [];
  const vertexCount = Math.max(points, 5);

  for (let i = 0; i < vertexCount; i += 1) {
    const angle = (i / vertexCount) * TAU;
    const radiusJitter = 0.68 + random() * 0.4;
    vertices.push({
      x: cx + Math.cos(angle) * width * 0.5 * radiusJitter,
      y: cy + Math.sin(angle) * height * 0.5 * radiusJitter
    });
  }

  ctx.beginPath();
  const first = vertices[0];
  const last = vertices[vertices.length - 1];
  ctx.moveTo((first.x + last.x) * 0.5, (first.y + last.y) * 0.5);

  for (let i = 0; i < vertices.length; i += 1) {
    const current = vertices[i];
    const next = vertices[(i + 1) % vertices.length];
    ctx.quadraticCurveTo(current.x, current.y, (current.x + next.x) * 0.5, (current.y + next.y) * 0.5);
  }

  ctx.closePath();
}

function addTextureGrain(ctx, random, opacity) {
  const { width, height } = ctx.canvas;
  const image = ctx.getImageData(0, 0, width, height);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const grain = (random() - 0.5) * 255 * opacity;
    data[i] = clamp(data[i] + grain, 0, 255);
    data[i + 1] = clamp(data[i + 1] + grain, 0, 255);
    data[i + 2] = clamp(data[i + 2] + grain, 0, 255);
  }
  ctx.putImageData(image, 0, 0);
}

function initHud() {
  const selectorBodies = PLANETS.flatMap((planet) => (planet.name === "Earth" ? [planet.name, "Moon"] : [planet.name]));
  selectorBodies.unshift("Sun");

  for (const bodyName of selectorBodies) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = bodyName;
    button.dataset.body = bodyName;
    button.addEventListener("click", () => selectBody(bodies.get(bodyName), { fly: true, reveal: true }));
    ui.bodyRail.appendChild(button);
  }

  ui.viewButtons.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view, true));
  });

  ui.closeInspector.addEventListener("click", () => {
    ui.inspector.classList.add("is-collapsed");
  });

  ui.rewind.addEventListener("click", () => {
    timeSpeed = timeSpeed >= 0 ? -DEFAULT_SPEED : Math.max(timeSpeed * 2, -512);
    previousSpeed = timeSpeed;
    updateTimelineUi();
  });

  ui.fastForward.addEventListener("click", () => {
    timeSpeed = timeSpeed <= 0 ? DEFAULT_SPEED : Math.min(timeSpeed * 2, 512);
    previousSpeed = timeSpeed;
    updateTimelineUi();
  });

  ui.play.addEventListener("click", () => {
    if (timeSpeed === 0) {
      timeSpeed = previousSpeed || DEFAULT_SPEED;
    } else {
      previousSpeed = timeSpeed;
      timeSpeed = 0;
    }
    updateTimelineUi();
  });

  ui.timeSlider.addEventListener("input", () => {
    simDay = Number(ui.timeSlider.value);
    timeSpeed = 0;
    updateCelestialPositions(0);
    updateTimelineUi();
  });

  const pointerStart = { x: 0, y: 0, time: 0 };
  canvas.addEventListener("pointerdown", (event) => {
    pointerStart.x = event.clientX;
    pointerStart.y = event.clientY;
    pointerStart.time = performance.now();
  });

  canvas.addEventListener("pointerup", (event) => {
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    const moved = Math.hypot(dx, dy);
    if (moved < 8 && performance.now() - pointerStart.time < 500) {
      pickBody(event.clientX, event.clientY);
    }
  });

  canvas.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const hit = getBodyAt(event.clientX, event.clientY);
    if (Boolean(hit) !== hovering) {
      hovering = Boolean(hit);
      canvas.style.cursor = hovering ? "pointer" : "grab";
    }
  });

  canvas.addEventListener("pointerleave", () => {
    hovering = false;
    canvas.style.cursor = "grab";
  });

  updateTimelineUi();
}

function setView(mode, animated) {
  viewMode = mode;
  ui.viewButtons.forEach((button) => {
    const active = button.dataset.view === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });

  controls.enableRotate = mode !== "top";
  controls.enablePan = true;
  controls.screenSpacePanning = mode === "top";
  camera.up.set(0, 1, 0);

  if (mode === "top") {
    clearTracking();
    camera.up.set(0, 0, -1);
    startCameraMove(new THREE.Vector3(0, 74, 0.01), new THREE.Vector3(0, 0, 0), animated ? 900 : 0);
    return;
  }

  if (mode === "earth") {
    const earth = bodies.get("Earth");
    if (earth) {
      const earthWorld = getWorldPosition(earth);
      const destination = earthWorld.clone().add(new THREE.Vector3(0, 3.6, 7.6));
      startCameraMove(destination, earthWorld, animated ? 1000 : 0, () => setTrackingTarget(earth));
    }
    return;
  }

  clearTracking();
  startCameraMove(new THREE.Vector3(0, 15, 38), new THREE.Vector3(0, 0, 0), animated ? 1000 : 0);
}

function pickBody(clientX, clientY) {
  const hit = getBodyAt(clientX, clientY);
  if (hit) {
    selectBody(hit, { fly: true, reveal: true });
  }
}

function getBodyAt(clientX, clientY) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const intersections = raycaster.intersectObjects(selectableMeshes, false);
  return intersections.length ? intersections[0].object.userData.body : null;
}

function selectBody(body, options = {}) {
  if (!body) return;
  selectedBody = body;
  ui.inspector.classList.remove("is-collapsed");

  for (const mesh of selectableMeshes) {
    const selected = mesh.userData.body === body;
    mesh.scale.setScalar(selected ? 1.08 : 1);
  }

  ui.bodyRail.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.body === body.name);
  });

  ui.bodyType.textContent = body.kind;
  ui.bodyName.textContent = body.name;
  ui.bodySummary.textContent = body.summary;
  ui.bodyRadius.textContent = `${formatNumber(body.radiusKm)} km`;
  ui.bodyOrbit.textContent = body.isSun ? "System center" : body.parent ? parentOrbitLabel(body) : `${body.distanceAU} AU`;
  ui.bodyYear.textContent = body.orbitalDays ? formatPeriod(body.orbitalDays) : "Static";
  ui.bodyMoons.textContent = body.isSun ? `${PLANETS.length} planets` : String(body.moonRefs?.length ?? body.moons ?? 0);
  ui.bodyFacts.replaceChildren(...body.facts.map((fact) => {
    const item = document.createElement("li");
    item.textContent = fact;
    return item;
  }));

  if (options.fly) {
    focusBody(body);
  } else if (options.reveal) {
    setTrackingTarget(body);
  }
}

function focusBody(body) {
  const world = getWorldPosition(body);
  const currentDirection = body.parent
    ? getWorldPosition(body.parent).sub(world)
    : camera.position.clone().sub(controls.target);
  if (currentDirection.lengthSq() < 0.001) currentDirection.set(1, 0.6, 1);
  currentDirection.normalize();

  const distance = body.parent
    ? Math.min(Math.max(body.visualRadius * 8, 0.62), body.orbitRadius * 0.7)
    : Math.max(body.visualRadius * 5.8, 4.1);
  const lift = new THREE.Vector3(0, Math.max(body.visualRadius * 1.2, body.parent ? 0.16 : 0.7), 0);
  const destination = world.clone().add(currentDirection.multiplyScalar(distance)).add(lift);

  if (viewMode === "top") {
    viewMode = "freeform";
    ui.viewButtons.forEach((button) => {
      const active = button.dataset.view === "freeform";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    controls.enableRotate = true;
    camera.up.set(0, 1, 0);
  }

  startCameraMove(destination, world, 950, () => setTrackingTarget(body));
}

function startCameraMove(toPosition, toTarget, duration = 900, after = null) {
  if (duration <= 0) {
    camera.position.copy(toPosition);
    controls.target.copy(toTarget);
    controls.update();
    if (after) after();
    return;
  }

  cameraFlight = {
    fromPosition: camera.position.clone(),
    toPosition: toPosition.clone(),
    fromTarget: controls.target.clone(),
    toTarget: toTarget.clone(),
    start: performance.now(),
    duration,
    after
  };
}

function setTrackingTarget(body) {
  trackingTarget = body;
  lastTrackingWorld.copy(getWorldPosition(body));
  if (body.parent) {
    lastTrackingParentDirection.copy(getWorldPosition(body.parent).sub(lastTrackingWorld).normalize());
  } else {
    lastTrackingParentDirection.set(0, 0, 0);
  }
}

function clearTracking() {
  trackingTarget = null;
  lastTrackingWorld.set(0, 0, 0);
  lastTrackingParentDirection.set(0, 0, 0);
}

function updateCameraFlight() {
  if (!cameraFlight) return;
  const elapsed = performance.now() - cameraFlight.start;
  const t = Math.min(elapsed / cameraFlight.duration, 1);
  const eased = easeInOutCubic(t);
  camera.position.lerpVectors(cameraFlight.fromPosition, cameraFlight.toPosition, eased);
  controls.target.lerpVectors(cameraFlight.fromTarget, cameraFlight.toTarget, eased);

  if (t >= 1) {
    const after = cameraFlight.after;
    cameraFlight = null;
    if (after) after();
  }
}

function updateTracking() {
  if (!trackingTarget || cameraFlight) return;

  const world = getWorldPosition(trackingTarget);
  const delta = world.clone().sub(lastTrackingWorld);
  camera.position.add(delta);
  controls.target.add(delta);

  if (trackingTarget.parent) {
    const parentDirection = getWorldPosition(trackingTarget.parent).sub(world).normalize();
    if (lastTrackingParentDirection.lengthSq() > 0.001 && parentDirection.lengthSq() > 0.001) {
      const frameRotation = new THREE.Quaternion().setFromUnitVectors(lastTrackingParentDirection, parentDirection);
      camera.position.sub(world).applyQuaternion(frameRotation).add(world);
      controls.target.sub(world).applyQuaternion(frameRotation).add(world);
    }
    lastTrackingParentDirection.copy(parentDirection);
  }

  lastTrackingWorld.copy(world);
}

function updateCelestialPositions(delta) {
  const sun = bodies.get("Sun");
  if (sun?.mesh) sun.mesh.rotation.y = (simDay / 27) * TAU;

  for (const planet of PLANETS) {
    const body = bodies.get(planet.name);
    const angle = planet.phase + (simDay / planet.orbitalDays) * TAU;
    body.group.position.set(Math.cos(angle) * planet.orbitRadius, 0, Math.sin(angle) * planet.orbitRadius);
    body.mesh.rotation.y = (simDay / (planet.rotationHours / 24)) * TAU;

    for (const moon of body.moonRefs) {
      const moonAngle = moon.phase + (simDay / moon.orbitalDays) * TAU;
      moon.group.position.set(Math.cos(moonAngle) * moon.orbitRadius, 0, Math.sin(moonAngle) * moon.orbitRadius);
      moon.group.rotation.set(0, 0, 0);
      moon.axialGroup.lookAt(body.group.position);
      moon.axialGroup.rotateY(Math.PI / 2);
      moon.mesh.rotation.set(0, 0, 0);
    }
  }
}

function updateTimelineUi() {
  ui.timeSlider.value = String(Math.round(simDay));
  const rounded = Math.round(simDay);
  const sign = rounded > 0 ? "+" : "";
  const earthYears = simDay / 365.25;
  const simulatedDate = new Date(BASE_TIMESTAMP + simDay * 86400000);
  ui.dateLabel.textContent = DATE_FORMATTER.format(simulatedDate);
  ui.deltaLabel.textContent = `Day ${sign}${rounded} | Year ${earthYears.toFixed(2)}`;
  ui.speedLabel.textContent = timeSpeed === 0 ? "Paused" : `${Math.abs(timeSpeed)} d/s ${timeSpeed > 0 ? "forward" : "reverse"}`;
  ui.play.classList.toggle("is-paused", timeSpeed === 0);
  ui.play.setAttribute("aria-label", timeSpeed === 0 ? "Play timeline" : "Pause timeline");
}

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);

  if (timeSpeed !== 0) {
    simDay = wrapDay(simDay + delta * timeSpeed);
  }

  updateCelestialPositions(delta);
  updateCameraFlight();
  updateTracking();
  controls.update();
  updateTimelineUi();
  renderer.render(scene, camera);
}

function getWorldPosition(body) {
  const position = new THREE.Vector3();
  body.mesh.getWorldPosition(position);
  return position;
}

function parentOrbitLabel(body) {
  const parent = body.parent?.name ?? "planet";
  return `${parent} orbit`;
}

function formatPeriod(days) {
  const abs = Math.abs(days);
  if (abs < 1) return `${(abs * 24).toFixed(1)} hours`;
  if (abs < 1000) return `${abs.toFixed(abs < 10 ? 2 : 1)} days`;
  return `${(abs / 365.25).toFixed(1)} years`;
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function wrapDay(value) {
  const size = DAY_RANGE.max - DAY_RANGE.min;
  let wrapped = value;
  while (wrapped > DAY_RANGE.max) wrapped -= size;
  while (wrapped < DAY_RANGE.min) wrapped += size;
  return wrapped;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function hashString(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  return function random() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

window.addEventListener("resize", () => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
});
