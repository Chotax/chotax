import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import { experience, services } from "./portfolioData.js";
import "./WorldExperience.css";

const sectors = [
  { id: "home", label: "Arrival", color: "#78d8ff", title: "I build complete digital products from idea to launch.", detail: "A design-minded software engineer bringing thoughtful interfaces, frontend, backend and deployment together." },
  { id: "about", label: "Origin", color: "#b69aff", title: "Technology should make the ambitious possible.", detail: "A little about the person, curiosity and craft behind the work." },
  { id: "experience", label: "Trajectory", color: "#75e3c2", title: "Good work comes from getting involved.", detail: "Practical experience across software development and business operations." },
  { id: "services", label: "Capabilities", color: "#ffc978", title: "From first sketch to final build.", detail: "A thoughtful mix of design and engineering, shaped around the people who use it." },
  { id: "skills", label: "Toolkit", color: "#ff91c8", title: "Tools I use to bring ideas to life.", detail: "Technologies and tools I use across software development." },
  { id: "projects", label: "Projects", color: "#91aaff", title: "A few things I've helped build.", detail: "Products, experiments and engineering work from across the journey." },
  { id: "contact", label: "Next chapter", color: "#d1e87c", title: "Have a good idea? Let's make it real.", detail: "Have a project in mind, need a developer, or want to talk through an idea?" },
];

function WorldProjectGallery({ gallery, projectName }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedShot = gallery[selectedIndex];

  return (
    <div className="world-project-gallery">
      <a
        className="world-project-preview"
        href={selectedShot.src}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full-size screenshot: ${selectedShot.label}`}
      >
        <img src={selectedShot.src} alt={selectedShot.alt} loading="lazy" />
        <span>{selectedShot.label} <span aria-hidden="true">↗</span></span>
      </a>
      {gallery.length > 1 ? (
        <div className="world-project-thumbnails" role="group" aria-label={`${projectName} screenshots`}>
          {gallery.map((shot, index) => (
            <button
              type="button"
              key={shot.src}
              className={index === selectedIndex ? "is-selected" : undefined}
              style={{ "--item-index": index }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Show ${shot.label} screenshot`}
              aria-pressed={index === selectedIndex}
            >
              <img src={shot.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function WorldSectionContent({ sectionId, projects, skills }) {
  if (sectionId === "home") {
    return (
      <>
        <p className="world-content-role">SAMUEL DAVID OKENWA · CHOTAX</p>
        <p className="world-content-copy">
          I bring products to life through thoughtful interface design, frontend engineering,
          backend systems, databases and deployment.
        </p>
        <div className="world-content-actions">
          <a href="/career-assets/Samuel_Okenwa_Full_Stack_Developer_CV.pdf" download>
            Download CV <span aria-hidden="true">↓</span>
          </a>
          <a href="mailto:techlegend4life@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
        <div className="world-content-tags" aria-label="Areas of focus">
          {["Frontend", "Backend", "UI/UX"].map((item, index) => (
            <span key={item} style={{ "--item-index": index }}>{item}</span>
          ))}
        </div>
      </>
    );
  }

  if (sectionId === "about") {
    return (
      <>
        <p className="world-content-copy">
          I’m a software developer working across interface design, frontend and backend
          development. I enjoy taking a project from its first idea through to a polished,
          working experience.
        </p>
        <p className="world-content-copy">
          My approach is curious and hands-on: understand the problem, make the experience
          clear, and build with care. I care about making things useful, considered and
          genuinely enjoyable to use.
        </p>
        <a className="world-content-link" href="mailto:techlegend4life@gmail.com">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </>
    );
  }

  if (sectionId === "experience") {
    return (
      <div className="world-content-cards">
        {experience.map((item, index) => (
          <article
            className="world-content-card"
            key={item.organization}
            style={{ "--item-index": index }}
          >
            <div className="world-card-meta">
              <span>{item.period}</span>
              {item.period.includes("Present") ? <span className="world-current">CURRENT</span> : null}
            </div>
            <h2>{item.role}</h2>
            <p className="world-card-subtitle">{item.organization}</p>
            <p>{item.summary}</p>
            <ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
          </article>
        ))}
      </div>
    );
  }

  if (sectionId === "services") {
    return (
      <div className="world-content-cards">
        {services.map((service, index) => (
          <article
            className="world-content-card world-service-card"
            key={service.name}
            style={{ "--item-index": index }}
          >
            <span className="world-card-index">{String(index + 1).padStart(2, "0")}</span>
            <h2>{service.name}</h2>
            <p>{service.description}</p>
            <span className="world-service-focus">{service.focus}</span>
          </article>
        ))}
      </div>
    );
  }

  if (sectionId === "skills") {
    return (
      <>
        <div className="world-skill-grid">
          {skills.map((skill, index) => (
            <div className="world-skill" key={skill.name} style={{ "--item-index": index }}>
              <span>{skill.name}</span>
              <small>{skill.level}</small>
            </div>
          ))}
        </div>
        <p className="world-learning-note"><strong>Currently learning</strong> Python · TypeScript · Java</p>
      </>
    );
  }

  if (sectionId === "projects") {
    return (
      <div className="world-content-cards world-project-grid">
        {projects.map((project, index) => {
          return (
            <article
              className="world-content-card world-project-card"
              key={project.id || project.number}
              style={{ "--item-index": index }}
            >
              {project.gallery?.length ? (
                <WorldProjectGallery gallery={project.gallery} projectName={project.name} />
              ) : null}
              <div className="world-card-meta">
                <span>{project.category}</span>
                <span>{project.number}</span>
              </div>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              {project.scope?.length ? (
                <ul className="world-project-scope">
                  {project.scope.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
              <div className="world-content-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tag} style={{ "--item-index": tagIndex }}>{tag}</span>
                ))}
              </div>
              <div className="world-project-links">
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noreferrer">
                    {project.linkLabel || "View project"} <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    {project.liveLinkLabel || "Visit live site"} <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <>
      <p className="world-content-copy">
        Have a project in mind, need a developer on your team, or simply want to talk through
        an idea? I’d love to hear about it.
      </p>
      <a className="world-contact-email" href="mailto:techlegend4life@gmail.com">
        techlegend4life@gmail.com <span aria-hidden="true">↗</span>
      </a>
      <div className="world-content-actions">
        <a href="https://github.com/chotax" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <a href="https://www.linkedin.com/in/samuel-okenwa-ab2763444" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
      <p className="world-content-location">BASED IN NIGERIA</p>
    </>
  );
}

const planetVertexShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const planetFragmentShader = `
  precision highp float;
  uniform float uTime;
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec3(1.0, 0.0, 0.0));
    float c = hash(i + vec3(0.0, 1.0, 0.0));
    float d = hash(i + vec3(1.0, 1.0, 0.0));
    float e = hash(i + vec3(0.0, 0.0, 1.0));
    float f1 = hash(i + vec3(1.0, 0.0, 1.0));
    float g = hash(i + vec3(0.0, 1.0, 1.0));
    float h = hash(i + vec3(1.0, 1.0, 1.0));
    return mix(
      mix(mix(a, b, f.x), mix(c, d, f.x), f.y),
      mix(mix(e, f1, f.x), mix(g, h, f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int octave = 0; octave < 5; octave++) {
      value += noise3(p) * amplitude;
      p = p * 2.03 + vec3(7.1, 3.7, 5.3);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 surface = normalize(vPosition);
    float drift = uTime * 0.035;
    float clouds = fbm(surface * 3.6 + vec3(drift, 0.0, -drift * 0.42));
    float bands = sin(surface.y * 15.0 + clouds * 9.0 + uTime * 0.14) * 0.055;
    float terrain = smoothstep(0.47, 0.66, clouds + bands);
    float oceanDepth = fbm(surface * 8.0 + vec3(0.0, drift * 0.4, 0.0));
    vec3 deepOcean = vec3(0.012, 0.035, 0.16);
    vec3 brightOcean = vec3(0.025, 0.28, 0.52);
    vec3 land = mix(vec3(0.12, 0.16, 0.43), vec3(0.48, 0.34, 0.62), clouds);
    vec3 ocean = mix(deepOcean, brightOcean, smoothstep(0.35, 0.78, oceanDepth));
    vec3 normal = normalize(vNormal);
    vec3 lightDirection = normalize(vec3(-0.55, 0.55, 0.8));
    float lighting = 0.28 + max(dot(normal, lightDirection), 0.0) * 0.9;
    float fresnel = pow(1.0 - max(dot(normal, normalize(vViewPosition)), 0.0), 2.8);
    vec3 color = mix(ocean, land, terrain) * lighting;
    color += fresnel * vec3(0.08, 0.38, 0.95);
    color += pow(max(dot(normal, lightDirection), 0.0), 24.0) * vec3(0.6, 0.72, 1.0);
    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const atmosphereFragmentShader = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    float rim = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0), 2.3);
    vec3 color = mix(vec3(0.08, 0.36, 1.0), vec3(0.27, 0.9, 1.0), rim);
    gl_FragColor = vec4(color, rim * 0.62);
  }
`;

function createNebulaTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  const haze = context.createRadialGradient(256, 256, 20, 256, 256, 250);
  haze.addColorStop(0, "rgba(80, 107, 255, 0.8)");
  haze.addColorStop(0.32, "rgba(139, 55, 218, 0.38)");
  haze.addColorStop(0.72, "rgba(28, 112, 208, 0.1)");
  haze.addColorStop(1, "rgba(0, 0, 0, 0)");
  context.fillStyle = haze;
  context.fillRect(0, 0, 512, 512);

  for (let index = 0; index < 24; index += 1) {
    const x = (index * 137) % 512;
    const y = (index * 223) % 512;
    const radius = 30 + ((index * 41) % 90);
    const cloud = context.createRadialGradient(x, y, 0, x, y, radius);
    cloud.addColorStop(0, index % 2 ? "rgba(82, 213, 255, 0.13)" : "rgba(220, 100, 255, 0.13)");
    cloud.addColorStop(1, "rgba(0, 0, 0, 0)");
    context.fillStyle = cloud;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function addNebulae(scene) {
  const texture = createNebulaTexture();
  const material = new THREE.SpriteMaterial({
    map: texture,
    color: "#c5b6ff",
    transparent: true,
    opacity: 0.46,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const placements = [
    { position: [-11, 6, -24], scale: [31, 22] },
    { position: [13, -5, -31], scale: [38, 28] },
    { position: [2, 13, -40], scale: [34, 24] },
  ];

  placements.forEach(({ position, scale }, index) => {
    const sprite = new THREE.Sprite(index === 0 ? material : material.clone());
    sprite.position.set(...position);
    sprite.scale.set(scale[0], scale[1], 1);
    sprite.material.opacity = 0.3 + index * 0.08;
    scene.add(sprite);
  });
}

function createStarfield(scene) {
  const count = window.matchMedia("(pointer: coarse)").matches ? 900 : 2800;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const color = new THREE.Color();

  for (let index = 0; index < count; index += 1) {
    const distance = 25 + Math.random() * 95;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[index * 3] = distance * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = distance * Math.cos(phi);
    positions[index * 3 + 2] = distance * Math.sin(phi) * Math.sin(theta);
    color.setHSL(0.53 + Math.random() * 0.17, 0.52, 0.64 + Math.random() * 0.34);
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const stars = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.12,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    }),
  );
  scene.add(stars);
  return stars;
}

function createDestinationLandmark(world, index, position, color, interactiveObjects) {
  const landmark = new THREE.Group();
  landmark.position.copy(position);
  landmark.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    position.clone().normalize(),
  );
  landmark.scale.setScalar([1.1, 1.2, 1.24, 1.32, 1.16, 1.28, 1.22][index]);
  world.add(landmark);

  const accent = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.85,
    metalness: 0.65,
    roughness: 0.24,
  });
  const structure = new THREE.MeshStandardMaterial({
    color: "#111a2b",
    emissive: color,
    emissiveIntensity: 0.14,
    metalness: 0.82,
    roughness: 0.28,
  });
  accent.userData.baseEmissiveIntensity = accent.emissiveIntensity;
  structure.userData.baseEmissiveIntensity = structure.emissiveIntensity;

  const addMesh = (geometry, material, coordinates, rotation = [0, 0, 0]) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...coordinates);
    mesh.rotation.set(...rotation);
    mesh.userData.sectionId = sectors[index].id;
    landmark.add(mesh);
    interactiveObjects.push(mesh);
  };

  addMesh(new THREE.CylinderGeometry(0.72, 0.9, 0.16, 8), structure, [0, -0.24, 0]);
  addMesh(
    new THREE.TorusGeometry(0.73, 0.018, 8, 48),
    accent,
    [0, -0.14, 0],
    [Math.PI / 2, 0, 0],
  );

  if (index === 0) {
    addMesh(new THREE.TorusGeometry(0.57, 0.035, 10, 64), accent, [0, 0.48, 0]);
    addMesh(new THREE.OctahedronGeometry(0.23, 1), structure, [0, 0.36, 0.02], [0.2, 0.35, 0.2]);
    addMesh(new THREE.BoxGeometry(0.08, 0.62, 0.08), accent, [0, 0.25, -0.18]);
  } else if (index === 1) {
    addMesh(new THREE.TorusGeometry(0.48, 0.025, 8, 56), accent, [0, 0.33, 0], [0.35, 0.2, 0]);
    addMesh(new THREE.TorusGeometry(0.68, 0.018, 8, 56), structure, [0, 0.33, 0], [-0.4, 0.65, 0.2]);
    [-0.38, 0, 0.38].forEach((x, stemIndex) => {
      addMesh(
        new THREE.CylinderGeometry(0.018, 0.025, 0.58 + stemIndex * 0.12, 8),
        accent,
        [x, 0.22, 0],
        [0, 0, (stemIndex - 1) * -0.22],
      );
    });
  } else if (index === 2) {
    [-0.46, 0, 0.46].forEach((x, stepIndex) => {
      const height = 0.3 + stepIndex * 0.2;
      addMesh(new THREE.BoxGeometry(0.13, height, 0.13), structure, [x, height / 2 - 0.08, 0]);
      addMesh(new THREE.SphereGeometry(0.07, 16, 12), accent, [x, height + 0.02, 0]);
    });
    const route = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-0.62, 0.25, 0),
        new THREE.Vector3(0, 0.48, 0),
        new THREE.Vector3(0.62, 0.68, 0),
      ]),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.76 }),
    );
    landmark.add(route);
  } else if (index === 3) {
    [-0.48, 0, 0.48].forEach((x, towerIndex) => {
      const height = [0.52, 0.82, 0.64][towerIndex];
      addMesh(new THREE.BoxGeometry(0.2, height, 0.2), structure, [x, height / 2 - 0.08, 0]);
      addMesh(new THREE.BoxGeometry(0.23, 0.045, 0.23), accent, [x, height - 0.05, 0]);
    });
  } else if (index === 4) {
    addMesh(new THREE.TorusGeometry(0.48, 0.018, 8, 56), accent, [0, 0.45, 0], [Math.PI / 2, 0.45, 0]);
    addMesh(new THREE.TorusGeometry(0.48, 0.014, 8, 56), structure, [0, 0.45, 0], [0.6, 0, 0.8]);
    addMesh(new THREE.IcosahedronGeometry(0.18, 1), accent, [0, 0.45, 0]);
    [[0.43, 0.58, 0], [-0.2, 0.18, 0.28], [-0.2, 0.68, -0.28]].forEach((point) => {
      addMesh(new THREE.SphereGeometry(0.075, 16, 12), structure, point);
    });
  } else if (index === 5) {
    [-0.32, 0.32].forEach((x, screenIndex) => {
      const rotation = [0, screenIndex === 0 ? 0.12 : -0.12, 0];
      addMesh(new THREE.BoxGeometry(0.48, 0.62, 0.08), structure, [x, 0.42, 0], rotation);
      addMesh(
        new THREE.PlaneGeometry(0.38, 0.49),
        accent,
        [x, 0.43, 0.046],
        rotation,
      );
      addMesh(new THREE.BoxGeometry(0.13, 0.035, 0.035), structure, [x - 0.1, 0.69, 0.08]);
      addMesh(new THREE.BoxGeometry(0.25, 0.025, 0.035), structure, [x, 0.16, 0.08]);
    });
  } else {
    [-0.52, 0.52].forEach((x) => {
      addMesh(new THREE.BoxGeometry(0.14, 1.05, 0.16), structure, [x, 0.43, 0]);
      addMesh(new THREE.BoxGeometry(0.22, 0.08, 0.22), accent, [x, 0.94, 0]);
    });
    addMesh(new THREE.BoxGeometry(1.18, 0.13, 0.16), structure, [0, 0.91, 0]);
    addMesh(new THREE.TorusGeometry(0.46, 0.026, 8, 56), accent, [0, 0.48, 0]);
  }

  return [accent, structure];
}

function createSectionNodes(world, interactiveNodes, interactiveObjects) {
  const nodeGroup = new THREE.Group();
  const nodeMaterials = [];
  const landmarkMaterials = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  sectors.forEach((sector, index) => {
    const y = 1 - ((index + 0.5) / sectors.length) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * index + 0.55;
    const position = new THREE.Vector3(
      Math.cos(theta) * radius * 5.3,
      y * 5.3,
      Math.sin(theta) * radius * 5.3,
    );
    landmarkMaterials.push(createDestinationLandmark(
      world,
      index,
      position,
      sector.color,
      interactiveObjects,
    ));
    const color = new THREE.Color(sector.color);
    const material = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 1.7,
      metalness: 0.25,
      roughness: 0.22,
    });
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), material);
    node.position.copy(position);
    node.userData.sectionId = sector.id;
    nodeGroup.add(node);
    interactiveNodes.push(node);
    interactiveObjects.push(node);
    nodeMaterials.push(material);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 20, 20),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    halo.position.copy(position);
    nodeGroup.add(halo);

    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(0.27, 0.012, 8, 48),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    orbit.position.copy(position);
    orbit.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize());
    nodeGroup.add(orbit);
  });

  const path = sectors.map((_, index) => {
    const node = nodeGroup.children[index * 3];
    return node.position.clone();
  });
  const constellation = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path, true, "centripetal"), 112, 0.012, 5, true),
    new THREE.MeshBasicMaterial({
      color: "#72cfff",
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  nodeGroup.add(constellation);
  world.add(nodeGroup);
  return { nodeMaterials, landmarkMaterials };
}

export default function WorldExperience({ onExit, projects, returnFocusRef, skills }) {
  const hostRef = useRef(null);
  const dialogRef = useRef(null);
  const exitButtonRef = useRef(null);
  const labelRefs = useRef([]);
  const onExitRef = useRef(onExit);
  const exitTimerRef = useRef(0);
  const exitStartedRef = useRef(false);
  const focusDestinationRef = useRef(null);
  const selectedSectionRef = useRef("home");
  const hoveredSectionRef = useRef(null);
  const [selectedSection, setSelectedSection] = useState("home");
  const [displayedSection, setDisplayedSection] = useState("home");
  const [hoveredSection, setHoveredSection] = useState(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const requestExit = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;
    setIsExiting(true);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 360;
    exitTimerRef.current = window.setTimeout(() => onExitRef.current(), delay);
  }, []);

  useEffect(() => {
    if (selectedSection === displayedSection) return undefined;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280;
    const transition = window.setTimeout(() => setDisplayedSection(selectedSection), delay);
    return () => window.clearTimeout(transition);
  }, [displayedSection, selectedSection]);

  useEffect(() => {
    onExitRef.current = onExit;
    selectedSectionRef.current = selectedSection;
    hoveredSectionRef.current = hoveredSection;
  }, [hoveredSection, onExit, selectedSection]);

  useEffect(() => {
    const previousFocus = returnFocusRef?.current || document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => exitButtonRef.current?.focus());
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestExit();
        return;
      }

      if (/^[1-7]$/.test(event.key)) {
        event.preventDefault();
        const sectionId = sectors[Number(event.key) - 1].id;
        selectedSectionRef.current = sectionId;
        setSelectedSection(sectionId);
        focusDestinationRef.current?.(sectionId);
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const currentIndex = sectors.findIndex((sector) => sector.id === selectedSectionRef.current);
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (currentIndex + direction + sectors.length) % sectors.length;
        const sectionId = sectors[nextIndex].id;
        selectedSectionRef.current = sectionId;
        setSelectedSection(sectionId);
        focusDestinationRef.current?.(sectionId);
        return;
      }

      if (event.key === "Tab") {
        const focusableElements = [...(dialogRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) || [])].filter((element) => (
          element.getAttribute("aria-hidden") !== "true" &&
          getComputedStyle(element).visibility !== "hidden" &&
          getComputedStyle(element).display !== "none"
        ));
        if (!focusableElements.length) return;
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.clearTimeout(exitTimerRef.current);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        window.setTimeout(() => previousFocus.focus(), 0);
      }
    };
  }, [requestExit, returnFocusRef]);

  const selectSection = (sectionId) => {
    selectedSectionRef.current = sectionId;
    setSelectedSection(sectionId);
    focusDestinationRef.current?.(sectionId);
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      const errorFrame = window.requestAnimationFrame(() => setWebglUnavailable(true));
      return () => window.cancelAnimationFrame(errorFrame);
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#030612");
    scene.fog = new THREE.FogExp2("#030612", 0.018);
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 180);
    camera.position.set(0, 0, 15.5);
    camera.lookAt(0, 0, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.matchMedia("(pointer: coarse)").matches ? 1.3 : 1.8));
    renderer.domElement.className = "world-webgl-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);
    scene.add(new THREE.AmbientLight("#8290ff", 1.35));

    const keyLight = new THREE.PointLight("#74c9ff", 38, 65, 1.7);
    keyLight.position.set(-5, 6, 9);
    scene.add(keyLight);
    const violetLight = new THREE.PointLight("#9a49ff", 28, 52, 1.8);
    violetLight.position.set(7, -4, -5);
    scene.add(violetLight);
    const goldLight = new THREE.PointLight("#ffb866", 12, 35, 2);
    goldLight.position.set(3, 5, 2);
    scene.add(goldLight);

    const stars = createStarfield(scene);
    addNebulae(scene);

    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const glowContext = glowCanvas.getContext("2d");
    const glow = glowContext.createRadialGradient(128, 128, 4, 128, 128, 128);
    glow.addColorStop(0, "rgba(104, 170, 255, 0.56)");
    glow.addColorStop(0.22, "rgba(100, 80, 255, 0.2)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    glowContext.fillStyle = glow;
    glowContext.fillRect(0, 0, 256, 256);
    const glowTexture = new THREE.CanvasTexture(glowCanvas);
    const corona = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture,
      color: "#718cff",
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }));
    corona.position.set(0, 0, -2.1);
    corona.scale.set(11, 11, 1);
    world.add(corona);

    const planetGroup = new THREE.Group();
    world.add(planetGroup);
    const planetMaterial = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: planetVertexShader,
      fragmentShader: planetFragmentShader,
    });
    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(2.35, 96, 72),
      planetMaterial,
    );
    planetGroup.add(planet);

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.53, 72, 56),
      new THREE.ShaderMaterial({
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    planetGroup.add(atmosphere);

    const rings = new THREE.Group();
    world.add(rings);
    [
      { radius: 3.05, tube: 0.025, color: "#78dcff", opacity: 0.82, rotation: [0.35, 0.18, 0.12] },
      { radius: 3.65, tube: 0.012, color: "#ac76ff", opacity: 0.64, rotation: [0.8, 0.4, -0.34] },
      { radius: 4.5, tube: 0.009, color: "#ffc878", opacity: 0.48, rotation: [1.08, -0.48, 0.58] },
    ].forEach(({ radius, tube, color, opacity, rotation }) => {
      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 10, 200),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      orbit.rotation.set(...rotation);
      rings.add(orbit);
    });

    const satellites = new THREE.Group();
    rings.add(satellites);
    [
      { position: [4.05, 0.1, 0], radius: 0.14, color: "#b9a3ff" },
      { position: [-3.35, 1.7, 0.7], radius: 0.09, color: "#ffd28b" },
      { position: [1.1, -4.25, 0.3], radius: 0.11, color: "#7de1da" },
    ].forEach(({ position, radius, color }) => {
      const satellite = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 20, 20),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 1.1,
          roughness: 0.3,
          metalness: 0.4,
        }),
      );
      satellite.position.set(...position);
      satellites.add(satellite);
    });

    const interactiveNodes = [];
    const interactiveObjects = [];
    const { nodeMaterials, landmarkMaterials } = createSectionNodes(
      world,
      interactiveNodes,
      interactiveObjects,
    );
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const projectedPosition = new THREE.Vector3();
    const worldPosition = new THREE.Vector3();
    const targetWorldOrientation = new THREE.Quaternion();
    const cameraForward = new THREE.Vector3(0, 0, 1);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let contextLost = false;
    let cameraTargetZ = camera.position.z;
    let isTravelling = false;
    let isDragging = false;
    let activePointerId = null;
    let dragMoved = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let angularVelocityX = 0;
    let angularVelocityY = 0;
    const overlay = host.parentElement;
    const labelObstructionElements = [
      overlay.querySelector(".world-content-panel"),
      overlay.querySelector(".world-topbar"),
      overlay.querySelector(".world-sector-nav"),
    ];
    let labelObstructionBounds = [];
    const updateLabelObstructions = () => {
      labelObstructionBounds = labelObstructionElements.map((element) => element.getBoundingClientRect());
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
      const compactViewport = bounds.width <= 620;
      world.scale.setScalar(compactViewport ? 0.72 : 1);
      world.position.set(compactViewport ? 0 : 2.6, compactViewport ? 5 : 0, 0);
      renderer.setSize(bounds.width, bounds.height, false);
      updateLabelObstructions();
    };

    const intersectNode = (event) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(interactiveObjects, false)[0]?.object;
    };

    const focusDestination = (sectionId) => {
      if (reducedMotion) return;
      const node = interactiveNodes.find((item) => item.userData.sectionId === sectionId);
      if (!node) return;
      targetWorldOrientation.setFromUnitVectors(node.position.clone().normalize(), cameraForward);
      angularVelocityX = 0;
      angularVelocityY = 0;
      cameraTargetZ = 14.2;
      isTravelling = true;
    };
    focusDestinationRef.current = focusDestination;

    const onPointerDown = (event) => {
      if (event.button !== 0 || !event.isPrimary) return;
      isTravelling = false;
      cameraTargetZ = camera.position.z;
      isDragging = true;
      dragMoved = false;
      activePointerId = event.pointerId;
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      previousPointerX = event.clientX;
      previousPointerY = event.clientY;
      angularVelocityX = 0;
      angularVelocityY = 0;
      renderer.domElement.setPointerCapture(event.pointerId);
      renderer.domElement.style.cursor = "grabbing";
    };

    const onPointerMove = (event) => {
      if (isDragging && event.pointerId === activePointerId) {
        const deltaX = event.clientX - previousPointerX;
        const deltaY = event.clientY - previousPointerY;
        if (Math.hypot(event.clientX - pointerStartX, event.clientY - pointerStartY) > 7) {
          dragMoved = true;
        }
        world.rotation.y += deltaX * 0.0045;
        world.rotation.x = THREE.MathUtils.clamp(world.rotation.x + deltaY * 0.0045, -1.05, 1.05);
        angularVelocityY = deltaX * 0.00055;
        angularVelocityX = deltaY * 0.00055;
        previousPointerX = event.clientX;
        previousPointerY = event.clientY;
        return;
      }

      const node = intersectNode(event);
      const nextHover = node?.userData.sectionId || null;
      hoveredSectionRef.current = nextHover;
      setHoveredSection((current) => current === nextHover ? current : nextHover);
      renderer.domElement.style.cursor = node ? "pointer" : "grab";
    };

    const onPointerUp = (event) => {
      if (event.pointerId !== activePointerId) return;
      const didDrag = dragMoved ||
        Math.hypot(event.clientX - pointerStartX, event.clientY - pointerStartY) > 7;
      isDragging = false;
      activePointerId = null;
      if (!didDrag) {
        const node = intersectNode(event);
        if (node?.userData.sectionId) {
          selectSection(node.userData.sectionId);
        }
      }
      renderer.domElement.style.cursor = "grab";
      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
    };

    const onPointerCancel = (event) => {
      if (event.pointerId !== activePointerId) return;
      isDragging = false;
      activePointerId = null;
      angularVelocityX = 0;
      angularVelocityY = 0;
      renderer.domElement.style.cursor = "grab";
    };

    const onWheel = (event) => {
      event.preventDefault();
      isTravelling = false;
      cameraTargetZ = THREE.MathUtils.clamp(cameraTargetZ + event.deltaY * 0.008, 8, 24);
    };

    const updateLabels = () => {
      const bounds = host.getBoundingClientRect();
      const intersects = (first, second) => (
        first.left < second.right &&
        first.right > second.left &&
        first.top < second.bottom &&
        first.bottom > second.top
      );
      world.updateMatrixWorld(true);
      camera.updateMatrixWorld();
      planetGroup.getWorldPosition(worldPosition);
      projectedPosition.copy(worldPosition).project(camera);
      const planetX = bounds.left + (projectedPosition.x * 0.5 + 0.5) * bounds.width;
      const planetY = bounds.top + (-projectedPosition.y * 0.5 + 0.5) * bounds.height;
      const destinations = sectors.map((sector, index) => {
        const node = interactiveNodes[index];
        node.getWorldPosition(worldPosition);
        projectedPosition.copy(worldPosition).project(camera);
        const x = bounds.left + (projectedPosition.x * 0.5 + 0.5) * bounds.width;
        const y = bounds.top + (-projectedPosition.y * 0.5 + 0.5) * bounds.height;
        const compactViewport = bounds.width <= 620;
        const scale = [1.1, 1.2, 1.24, 1.32, 1.16, 1.28, 1.22][index];
        const radius = Math.max(
          compactViewport ? 45 : 72,
          Math.min(compactViewport ? 70 : 112, Math.min(bounds.width, bounds.height) * 0.105 * scale),
        );
        return {
          sector,
          index,
          x,
          y,
          radius,
          inFront: worldPosition.z > 0.15,
          onScreen: Math.abs(projectedPosition.x) < 0.98 &&
            Math.abs(projectedPosition.y) < 0.98 &&
            projectedPosition.z > -1 &&
            projectedPosition.z < 1,
          rect: { left: x - radius, right: x + radius, top: y - radius, bottom: y + radius },
        };
      });
      const visibleLandmarks = destinations.filter(({ inFront, onScreen }) => inFront && onScreen);
      const placedLabels = [];

      destinations.forEach((destination) => {
        const { sector, index, x, y, radius, inFront, onScreen } = destination;
        const label = labelRefs.current[index];
        if (!label) return;

        let labelRect = null;
        if (inFront && onScreen) {
          const halfWidth = label.offsetWidth / 2;
          const halfHeight = label.offsetHeight / 2;
          const outwardX = x - planetX;
          const outwardY = y - planetY;
          const outwardLength = Math.hypot(outwardX, outwardY) || 1;
          const radialX = outwardX / outwardLength;
          const radialY = outwardY / outwardLength;
          const directions = [
            [radialX, radialY],
            [radialY, -radialX],
            [-radialY, radialX],
            [-radialX, -radialY],
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ].sort((first, second) => (
            second[0] * radialX + second[1] * radialY -
            (first[0] * radialX + first[1] * radialY)
          ));

          for (const [directionX, directionY] of directions) {
            const separation = (radius + 10) * (Math.abs(directionX) + Math.abs(directionY)) +
              halfWidth * Math.abs(directionX) +
              halfHeight * Math.abs(directionY);
            for (const distanceScale of [1, 1.25, 1.55]) {
              const labelX = x + directionX * separation * distanceScale;
              const labelY = y + directionY * separation * distanceScale;
              const candidate = {
                left: labelX - halfWidth,
                right: labelX + halfWidth,
                top: labelY - halfHeight,
                bottom: labelY + halfHeight,
              };
              const withinViewport = candidate.left >= bounds.left + 8 &&
                candidate.right <= bounds.right - 8 &&
                candidate.top >= bounds.top + 36 &&
                candidate.bottom <= bounds.bottom - 8;
              const blockedByLandmark = visibleLandmarks.some((landmark) => (
                intersects(candidate, landmark.rect)
              ));
              const blockedByInterface = labelObstructionBounds.some((rect) => (
                intersects(candidate, rect)
              ));
              const blockedByLabel = placedLabels.some((rect) => intersects(candidate, rect));
              if (withinViewport && !blockedByLandmark && !blockedByInterface && !blockedByLabel) {
                label.style.left = `${labelX}px`;
                label.style.top = `${labelY}px`;
                labelRect = candidate;
                break;
              }
            }
            if (labelRect) break;
          }
        }

        const isVisible = Boolean(labelRect);
        label.style.opacity = isVisible ? "1" : "0";
        label.style.visibility = isVisible ? "visible" : "hidden";
        label.style.pointerEvents = isVisible ? "auto" : "none";
        label.tabIndex = isVisible ? 0 : -1;
        label.setAttribute("aria-hidden", String(!isVisible));
        label.classList.toggle("is-selected", selectedSectionRef.current === sector.id);
        label.classList.toggle("is-hovered", hoveredSectionRef.current === sector.id);
        if (labelRect) placedLabels.push(labelRect);
      });
    };

    const animate = (time) => {
      if (document.hidden || contextLost) {
        frameId = 0;
        return;
      }

      const motion = reducedMotion ? 0 : 1;
      const transitionEase = reducedMotion ? 1 : 0.075;
      planet.rotation.y += 0.00042 * motion;
      atmosphere.rotation.y -= 0.00026 * motion;
      rings.rotation.z += 0.00012 * motion;
      stars.rotation.y += 0.000012 * motion;
      planetMaterial.uniforms.uTime.value = time * 0.001 * motion;

      if (!isDragging) {
        if (isTravelling) {
          world.quaternion.slerp(targetWorldOrientation, transitionEase);
          if (world.quaternion.angleTo(targetWorldOrientation) < 0.002) {
            world.quaternion.copy(targetWorldOrientation);
            isTravelling = false;
          }
        } else if (motion) {
          world.rotation.x = THREE.MathUtils.clamp(world.rotation.x + angularVelocityX, -1.05, 1.05);
          world.rotation.y += angularVelocityY;
          angularVelocityX *= 0.94;
          angularVelocityY *= 0.94;
          if (Math.abs(angularVelocityX) < 0.00008) angularVelocityX = 0;
          if (Math.abs(angularVelocityY) < 0.00008) angularVelocityY = 0;
        }
      }

      nodeMaterials.forEach((material, index) => {
        const section = sectors[index];
        const active = selectedSectionRef.current === section.id;
        const hovered = hoveredSectionRef.current === section.id;
        material.emissiveIntensity = active ? 2.7 : hovered ? 2.3 : 1.5;
        landmarkMaterials[index].forEach((landmarkMaterial) => {
          const baseIntensity = landmarkMaterial.userData.baseEmissiveIntensity;
          landmarkMaterial.emissiveIntensity = active
            ? baseIntensity * 2.5
            : hovered
              ? baseIntensity * 1.7
              : baseIntensity;
        });
      });

      camera.position.z += (cameraTargetZ - camera.position.z) * transitionEase;
      camera.lookAt(0, 0, 0);
      updateLabels();
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    const onContextLost = () => {
      contextLost = true;
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      setWebglUnavailable(true);
    };

    const onContextRestored = (event) => {
      event.preventDefault();
      contextLost = false;
      setWebglUnavailable(false);
      if (!document.hidden && !frameId) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (!document.hidden && !frameId && !contextLost) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    if (resizeObserver) resizeObserver.observe(host);
    else window.addEventListener("resize", resize);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerCancel);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();
    frameId = window.requestAnimationFrame(animate);

    return () => {
      focusDestinationRef.current = null;
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerCancel);
      renderer.domElement.removeEventListener("wheel", onWheel);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      if (frameId) window.cancelAnimationFrame(frameId);
      const disposedMaterials = new Set();
      const disposedTextures = new Set();
      const disposeMaterial = (material) => {
        if (!material || disposedMaterials.has(material)) return;
        disposedMaterials.add(material);
        Object.values(material).forEach((value) => {
          if (value?.isTexture && !disposedTextures.has(value)) {
            disposedTextures.add(value);
            value.dispose();
          }
        });
        material.dispose();
      };
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach(disposeMaterial);
        } else {
          disposeMaterial(object.material);
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const contentSection = sectors.find((sector) => sector.id === displayedSection);
  const textIsDeparting = selectedSection !== displayedSection;
  const world = (
    <div
      className={`world-overlay${isExiting ? " is-exiting" : ""}`}
      data-sector={displayedSection}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-title"
    >
      <div className="world-scene-host" ref={hostRef} />
      <div className="world-vignette" aria-hidden="true" />
      <div className="world-star-dust" aria-hidden="true" />
      <header className="world-topbar">
        <div className="world-wordmark">
          <span className="world-brand-orb" aria-hidden="true" />
          <span>CHOTAX <small>UNIVERSE</small></span>
        </div>
        <div className="world-live-status"><i /> LIVE / 07 SECTORS</div>
        <button
          className="world-exit"
          type="button"
          onClick={requestExit}
          ref={exitButtonRef}
        >
          <span aria-hidden="true">×</span>
          EXIT 3D WORLD
          <kbd>ESC</kbd>
        </button>
      </header>

      <section
        className={`world-content-panel world-content-panel--${displayedSection}`}
        style={{ "--sector-accent": contentSection.color }}
        aria-label={`${contentSection.label} portfolio section`}
      >
        <div className={`world-content-stage${textIsDeparting ? " is-departing" : ""}`}>
        <div className="world-content-heading" key={`heading-${displayedSection}`}>
          <div className="world-content-heading-meta">
            <p className="world-kicker">CHOTAX / PORTFOLIO</p>
            <span className="world-coordinate">
              CH / {String(sectors.findIndex((sector) => sector.id === displayedSection) + 1).padStart(2, "0")}
            </span>
          </div>
          <p className="world-content-section-label">{contentSection.label}</p>
          <h1 id="world-title" aria-label={contentSection.title} aria-live="polite" aria-atomic="true">
            {contentSection.title.split(/\s+/).map((word, index) => (
              <span
                className="world-title-word"
                key={`${displayedSection}-${index}`}
                style={{ "--word-index": index }}
                aria-hidden="true"
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="world-content-summary">{contentSection.detail}</p>
        </div>
        <div className="world-content-body" key={`body-${displayedSection}`}>
          <WorldSectionContent sectionId={displayedSection} projects={projects} skills={skills} />
        </div>
        <div className="world-gesture-hint">
          <span className="world-gesture-icon" aria-hidden="true">↗</span>
          DRAG TO ORBIT <i /> SELECT A DESTINATION
        </div>
        </div>
      </section>

      <div className="world-label-layer" aria-label="Visible portfolio sectors">
        {sectors.map((sector, index) => (
          <button
            className="world-anchor"
            type="button"
            key={sector.id}
            ref={(element) => { labelRefs.current[index] = element; }}
            onClick={() => selectSection(sector.id)}
            style={{ "--sector-color": sector.color }}
            aria-label={`Select ${sector.label} sector`}
          >
            <span className="world-anchor-dot" />
            <span>{sector.label}</span>
          </button>
        ))}
      </div>

      <div className="world-bottom">
        <nav className="world-sector-nav" aria-label="Choose a portfolio destination">
          <span className="world-nav-title">EXPLORE THE PORTFOLIO <b aria-hidden="true">/ 1–7</b></span>
          <div className="world-sector-list">
            {sectors.map((sector, index) => (
              <button
                type="button"
                key={sector.id}
                className={selectedSection === sector.id ? "is-selected" : undefined}
                onClick={() => selectSection(sector.id)}
                style={{ "--sector-color": sector.color }}
                aria-pressed={selectedSection === sector.id}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {sector.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {webglUnavailable ? (
        <div className="world-webgl-error" role="alert">
          <strong>This browser could not start the 3D world.</strong>
          <span>Enable WebGL or use a modern browser, then try again.</span>
          <button type="button" onClick={requestExit}>Return to portfolio</button>
        </div>
      ) : null}
      <p className="world-worldmark">A DIGITAL UNIVERSE BY CHOTAX <span>·</span> BUILT TO BE EXPLORED</p>
    </div>
  );

  return createPortal(world, document.body);
}
