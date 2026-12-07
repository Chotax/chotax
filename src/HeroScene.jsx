import { useEffect, useRef } from "react";

const GOLDEN_RATIO = (1 + Math.sqrt(5)) / 2;
const vertices = [
  [-1, GOLDEN_RATIO, 0],
  [1, GOLDEN_RATIO, 0],
  [-1, -GOLDEN_RATIO, 0],
  [1, -GOLDEN_RATIO, 0],
  [0, -1, GOLDEN_RATIO],
  [0, 1, GOLDEN_RATIO],
  [0, -1, -GOLDEN_RATIO],
  [0, 1, -GOLDEN_RATIO],
  [GOLDEN_RATIO, 0, -1],
  [GOLDEN_RATIO, 0, 1],
  [-GOLDEN_RATIO, 0, -1],
  [-GOLDEN_RATIO, 0, 1],
].map((vertex) => {
  const length = Math.hypot(...vertex);
  return vertex.map((coordinate) => coordinate / length);
});

const faces = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

const edges = [...new Set(
  faces.flatMap(([a, b, c]) => [
    [a, b],
    [b, c],
    [c, a],
  ].map(([first, second]) => [Math.min(first, second), Math.max(first, second)].join(":"))),
)].map((edge) => edge.split(":").map(Number));

const sectionNodes = [
  { id: "home", label: "Home", vertex: 5, color: "#77d2ff" },
  { id: "about", label: "About", vertex: 0, color: "#b99aff" },
  { id: "experience", label: "Experience", vertex: 1, color: "#72e2c0" },
  { id: "services", label: "Services", vertex: 4, color: "#ffc978" },
  { id: "skills", label: "Skills", vertex: 9, color: "#ff91c8" },
  { id: "projects", label: "Projects", vertex: 2, color: "#91aaff" },
  { id: "contact", label: "Contact", vertex: 3, color: "#d1e87c" },
];

export default function HeroScene() {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = frameRef.current;
    const frame = scene?.parentElement;
    const context = canvas?.getContext("2d", { alpha: true });

    if (!canvas || !scene || !frame || !context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compactPointer = window.matchMedia("(pointer: coarse)").matches;
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const pointerPosition = { x: 0, y: 0 };
    const burst = { x: 0, y: 0, startedAt: -Infinity };
    const rotation = { x: -0.12, y: 0.18 };
    const angularVelocity = { x: 0, y: 0 };
    const lastPointer = { x: 0, y: 0 };
    const pointerDown = { x: 0, y: 0 };
    let markerPositions = [];
    let activePointerId = null;
    let dragged = false;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let lastFrameTime = 0;
    let isVisible = true;
    let isDragging = false;
    let pointerInside = false;

    const resize = () => {
      const bounds = frame.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, compactPointer ? 1.25 : 1.6);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (reducedMotion) draw(0);
    };

    const draw = (time) => {
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);
      const centerX = width * 0.5;
      const centerY = height * 0.48;
      const size = Math.min(width, height) * 0.37;
      const rotateY = rotation.y + pointerCurrent.x * 0.12;
      const rotateX = rotation.x + pointerCurrent.y * 0.1;
      const cosX = Math.cos(rotateX);
      const sinX = Math.sin(rotateX);
      const cosY = Math.cos(rotateY);
      const sinY = Math.sin(rotateY);
      const projected = vertices.map(([x, y, z]) => {
        const rotatedX = x * cosY - z * sinY;
        const rotatedZ = x * sinY + z * cosY;
        const tiltedY = y * cosX - rotatedZ * sinX;
        const tiltedZ = y * sinX + rotatedZ * cosX;
        const perspective = 2.9 / (2.9 - tiltedZ * 0.48);
        return {
          x: centerX + rotatedX * size * perspective,
          y: centerY + tiltedY * size * perspective,
          z: tiltedZ,
        };
      });
      markerPositions = sectionNodes.map((node) => ({
        ...node,
        ...projected[node.vertex],
      }));
      const hoveredNodeIndex = pointerInside ? markerPositions.reduce((closestIndex, marker, index) => {
        if (marker.z < -0.05) return closestIndex;
        const distance = Math.hypot(marker.x - pointerPosition.x, marker.y - pointerPosition.y);
        const closest = markerPositions[closestIndex];
        const closestDistance = closest && closest.z >= -0.05
          ? Math.hypot(closest.x - pointerPosition.x, closest.y - pointerPosition.y)
          : Infinity;
        return distance < 18 && distance < closestDistance ? index : closestIndex;
      }, -1) : -1;
      if (!isDragging) frame.style.cursor = hoveredNodeIndex >= 0 ? "pointer" : "grab";

      const atmosphere = context.createRadialGradient(
        centerX,
        centerY,
        size * 0.08,
        centerX,
        centerY,
        size * 1.6,
      );
      atmosphere.addColorStop(0, "rgba(54, 133, 255, 0.16)");
      atmosphere.addColorStop(0.55, "rgba(117, 75, 220, 0.055)");
      atmosphere.addColorStop(1, "rgba(8, 11, 18, 0)");
      context.fillStyle = atmosphere;
      context.fillRect(0, 0, width, height);

      const coreGlow = context.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        size * 0.72,
      );
      coreGlow.addColorStop(0, "rgba(151, 207, 255, 0.18)");
      coreGlow.addColorStop(0.35, "rgba(77, 142, 255, 0.08)");
      coreGlow.addColorStop(1, "rgba(77, 142, 255, 0)");
      context.fillStyle = coreGlow;
      context.beginPath();
      context.arc(centerX, centerY, size * 0.72, 0, Math.PI * 2);
      context.fill();

      context.save();
      context.translate(centerX, centerY);
      context.rotate(-0.2);
      context.strokeStyle = "rgba(114, 173, 255, 0.24)";
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(0, 0, size * 1.42, size * 0.46, 0, 0, Math.PI * 2);
      context.stroke();
      context.rotate(0.65);
      context.strokeStyle = "rgba(183, 142, 255, 0.16)";
      context.beginPath();
      context.ellipse(0, 0, size * 1.37, size * 0.43, 0, 0, Math.PI * 2);
      context.stroke();
      context.restore();

      const orderedFaces = [...faces].sort((first, second) => {
        const firstDepth = first.reduce((sum, index) => sum + projected[index].z, 0);
        const secondDepth = second.reduce((sum, index) => sum + projected[index].z, 0);
        return firstDepth - secondDepth;
      });

      orderedFaces.forEach(([a, b, c]) => {
        const face = [projected[a], projected[b], projected[c]];
        const depth = face.reduce((sum, vertex) => sum + vertex.z, 0) / 3;
        context.beginPath();
        context.moveTo(face[0].x, face[0].y);
        context.lineTo(face[1].x, face[1].y);
        context.lineTo(face[2].x, face[2].y);
        context.closePath();
        context.fillStyle = depth > 0
          ? `rgba(70, 157, 255, ${0.035 + depth * 0.025})`
          : "rgba(139, 111, 218, 0.018)";
        context.fill();
      });

      edges.forEach(([first, second]) => {
        const start = projected[first];
        const end = projected[second];
        const depth = (start.z + end.z) / 2;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.strokeStyle = depth > 0
          ? "rgba(139, 198, 255, 0.75)"
          : "rgba(150, 152, 222, 0.22)";
        context.lineWidth = depth > 0 ? 1.15 : 0.8;
        context.stroke();
      });

      const pulsePosition = time * 0.00007;
      const pulseEdgeIndex = Math.floor(pulsePosition) % edges.length;
      const pulseProgress = pulsePosition % 1;
      const [pulseStartIndex, pulseEndIndex] = edges[pulseEdgeIndex];
      const pulseStart = projected[pulseStartIndex];
      const pulseEnd = projected[pulseEndIndex];
      const pulseX = pulseStart.x + (pulseEnd.x - pulseStart.x) * pulseProgress;
      const pulseY = pulseStart.y + (pulseEnd.y - pulseStart.y) * pulseProgress;
      const pulseGlow = context.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 19);
      pulseGlow.addColorStop(0, "rgba(220, 241, 255, 0.95)");
      pulseGlow.addColorStop(0.18, "rgba(102, 186, 255, 0.55)");
      pulseGlow.addColorStop(1, "rgba(102, 186, 255, 0)");
      context.fillStyle = pulseGlow;
      context.beginPath();
      context.arc(pulseX, pulseY, 19, 0, Math.PI * 2);
      context.fill();

      projected.forEach(({ x, y, z }, index) => {
        const shimmer = reducedMotion ? 0 : (Math.sin(time * 0.0014 + index * 1.7) + 1) * 0.5;
        context.beginPath();
        context.arc(x, y, z > 0 ? 2 + shimmer * 0.75 : 1.35, 0, Math.PI * 2);
        context.fillStyle = z > 0 ? "#d4eaff" : "#8e8aac";
        context.shadowBlur = z > 0 ? 9 + shimmer * 9 : 0;
        context.shadowColor = "#65baff";
        context.fill();
        context.shadowBlur = 0;
      });

      markerPositions.forEach((marker, index) => {
        const isHovered = index === hoveredNodeIndex;
        const opacity = marker.z > 0 ? 1 : 0.34;
        context.globalAlpha = opacity;
        context.beginPath();
        context.arc(marker.x, marker.y, isHovered ? 8 : 5.5, 0, Math.PI * 2);
        context.strokeStyle = marker.color;
        context.lineWidth = isHovered ? 1.5 : 1;
        context.shadowBlur = isHovered ? 17 : 10;
        context.shadowColor = marker.color;
        context.stroke();
        context.beginPath();
        context.arc(marker.x, marker.y, isHovered ? 3.2 : 2.4, 0, Math.PI * 2);
        context.fillStyle = "#f3f8ff";
        context.fill();
        context.shadowBlur = 0;
        context.globalAlpha = 1;

        if (isHovered) {
          context.font = "600 10px Inter, sans-serif";
          const labelWidth = context.measureText(marker.label).width + 16;
          const labelX = marker.x + labelWidth + 18 > width
            ? marker.x - labelWidth - 12
            : marker.x + 12;
          const labelY = Math.max(14, Math.min(height - 12, marker.y - 7));
          context.fillStyle = "rgba(8, 13, 23, 0.9)";
          context.fillRect(labelX, labelY - 10, labelWidth, 20);
          context.strokeStyle = `${marker.color}88`;
          context.lineWidth = 1;
          context.strokeRect(labelX, labelY - 10, labelWidth, 20);
          context.fillStyle = "#f2f5fb";
          context.textBaseline = "middle";
          context.fillText(marker.label, labelX + 8, labelY);
        }
      });

      if (pointerInside) {
        const pointerX = centerX + pointerCurrent.x * width * 0.5;
        const pointerY = centerY + pointerCurrent.y * height * 0.5;
        const pointerGlow = context.createRadialGradient(
          pointerX,
          pointerY,
          0,
          pointerX,
          pointerY,
          size * 0.65,
        );
        pointerGlow.addColorStop(0, "rgba(98, 182, 255, 0.1)");
        pointerGlow.addColorStop(1, "rgba(98, 182, 255, 0)");
        context.fillStyle = pointerGlow;
        context.fillRect(0, 0, width, height);
      }

      const burstAge = time - burst.startedAt;
      if (burstAge >= 0 && burstAge < 720) {
        const progress = burstAge / 720;
        const radius = 12 + progress * size * 0.72;
        context.beginPath();
        context.arc(burst.x, burst.y, radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(157, 213, 255, ${(1 - progress) * 0.75})`;
        context.lineWidth = 1.5;
        context.shadowBlur = 16;
        context.shadowColor = "#65baff";
        context.stroke();
        context.shadowBlur = 0;
      }

      if (!reducedMotion) {
        const particleCount = compactPointer ? 12 : 22;
        for (let index = 0; index < particleCount; index += 1) {
          const angle = index * 2.399 + time * (index % 2 ? 0.000035 : -0.000027);
          const radius = size * (0.62 + ((index * 37) % 31) / 50) +
            Math.sin(time * 0.0008 + index) * 3;
          const x = centerX + Math.cos(angle) * radius;
          const y = centerY + Math.sin(angle) * radius * 0.68;
          const pulse = (Math.sin(time * 0.001 + index) + 1) * 0.5;
          context.beginPath();
          context.arc(x, y, 0.7 + pulse * 0.6, 0, Math.PI * 2);
          context.fillStyle = `rgba(166, 205, 255, ${0.2 + pulse * 0.45})`;
          context.fill();
        }
      }
    };

    const animate = (time) => {
      frameId = 0;
      if (!isVisible || document.hidden) return;
      if (time - lastFrameTime >= (compactPointer ? 32 : 16)) {
        lastFrameTime = time;
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.055;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.055;
        if (!isDragging) {
          rotation.x = Math.max(
            -Math.PI * 0.48,
            Math.min(Math.PI * 0.48, rotation.x + angularVelocity.x),
          );
          rotation.y += angularVelocity.y;
          angularVelocity.x *= 0.94;
          angularVelocity.y *= 0.94;
          if (Math.abs(angularVelocity.x) < 0.0001) angularVelocity.x = 0;
          if (Math.abs(angularVelocity.y) < 0.0001) angularVelocity.y = 0;
        }
        draw(time);
      }
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!reducedMotion && isVisible && !document.hidden && !frameId) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const renderForInput = () => {
      if (reducedMotion) {
        pointerCurrent.x = pointerTarget.x;
        pointerCurrent.y = pointerTarget.y;
        draw(performance.now());
      }
    };

    const findNodeAt = (x, y) => markerPositions
      .filter((marker) => marker.z >= -0.05)
      .map((marker) => ({
        marker,
        distance: Math.hypot(marker.x - x, marker.y - y),
      }))
      .filter(({ distance }) => distance <= 18)
      .sort((first, second) => first.distance - second.distance)[0]?.marker;

    const navigateToSection = (sectionId) => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    };

    const updatePointer = (event) => {
      if (isDragging && event.pointerId !== activePointerId) return;
      if (!isDragging && event.pointerType !== "mouse") return;
      if (isDragging) {
        const deltaX = event.clientX - lastPointer.x;
        const deltaY = event.clientY - lastPointer.y;
        if (Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 8) {
          dragged = true;
        }
        rotation.x = Math.max(
          -Math.PI * 0.48,
          Math.min(Math.PI * 0.48, rotation.x + deltaY * 0.008),
        );
        rotation.y += deltaX * 0.008;
        angularVelocity.x = deltaY * 0.00065;
        angularVelocity.y = deltaX * 0.00065;
        lastPointer.x = event.clientX;
        lastPointer.y = event.clientY;
      }
      const bounds = frame.getBoundingClientRect();
      pointerPosition.x = event.clientX - bounds.left;
      pointerPosition.y = event.clientY - bounds.top;
      pointerTarget.x = (pointerPosition.x / bounds.width - 0.5) * 2;
      pointerTarget.y = (pointerPosition.y / bounds.height - 0.5) * 2;
      pointerInside = true;
      frame.style.setProperty("--scene-light-x", `${(pointerPosition.x / bounds.width) * 100}%`);
      frame.style.setProperty("--scene-light-y", `${(pointerPosition.y / bounds.height) * 100}%`);
      frame.style.setProperty("--scene-tilt-x", `${-pointerTarget.y * 3}deg`);
      frame.style.setProperty("--scene-tilt-y", `${pointerTarget.x * 3}deg`);
      renderForInput();
    };

    const onPointerDown = (event) => {
      if (event.button !== 0 || !event.isPrimary) return;
      isDragging = true;
      activePointerId = event.pointerId;
      dragged = false;
      pointerDown.x = event.clientX;
      pointerDown.y = event.clientY;
      lastPointer.x = event.clientX;
      lastPointer.y = event.clientY;
      angularVelocity.x = 0;
      angularVelocity.y = 0;
      frame.setPointerCapture(event.pointerId);
      updatePointer(event);
      frame.style.cursor = "grabbing";
    };

    const onPointerUp = (event) => {
      if (event.pointerId !== activePointerId) return;
      const bounds = frame.getBoundingClientRect();
      const localX = event.clientX - bounds.left;
      const localY = event.clientY - bounds.top;
      const didDrag = dragged ||
        Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 8;
      isDragging = false;
      activePointerId = null;
      if (!didDrag) {
        const targetNode = findNodeAt(localX, localY);
        if (targetNode) navigateToSection(targetNode.id);
        if (!reducedMotion) {
          burst.x = localX;
          burst.y = localY;
          burst.startedAt = performance.now();
        }
      }
      frame.style.cursor = "grab";
      if (frame.hasPointerCapture(event.pointerId)) {
        frame.releasePointerCapture(event.pointerId);
      }
      if (localX < 0 || localY < 0 || localX > bounds.width || localY > bounds.height) {
        pointerInside = false;
        pointerTarget.x = 0;
        pointerTarget.y = 0;
        frame.style.setProperty("--scene-light-x", "50%");
        frame.style.setProperty("--scene-light-y", "50%");
        frame.style.setProperty("--scene-tilt-x", "0deg");
        frame.style.setProperty("--scene-tilt-y", "0deg");
      }
      renderForInput();
    };

    const onPointerCancel = (event) => {
      if (event.pointerId !== activePointerId) return;
      isDragging = false;
      activePointerId = null;
      angularVelocity.x = 0;
      angularVelocity.y = 0;
      frame.style.cursor = "grab";
    };

    const onPointerLeave = () => {
      if (isDragging) return;
      pointerInside = false;
      pointerTarget.x = 0;
      pointerTarget.y = 0;
      frame.style.setProperty("--scene-light-x", "50%");
      frame.style.setProperty("--scene-light-y", "50%");
      frame.style.setProperty("--scene-tilt-x", "0deg");
      frame.style.setProperty("--scene-tilt-y", "0deg");
      renderForInput();
    };

    const onKeyDown = (event) => {
      const rotationStep = 0.28;
      if (event.key === "ArrowLeft") rotation.y -= rotationStep;
      else if (event.key === "ArrowRight") rotation.y += rotationStep;
      else if (event.key === "ArrowUp") rotation.x = Math.max(-Math.PI * 0.48, rotation.x - rotationStep);
      else if (event.key === "ArrowDown") rotation.x = Math.min(Math.PI * 0.48, rotation.x + rotationStep);
      else if (/^[1-7]$/.test(event.key)) {
        navigateToSection(sectionNodes[Number(event.key) - 1].id);
      } else {
        return;
      }
      event.preventDefault();
      renderForInput();
    };

    const onVisibilityChange = () => {
      if (document.hidden && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else {
        startAnimation();
      }
    };

    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    if (resizeObserver) resizeObserver.observe(frame);
    else window.addEventListener("resize", resize);
    frame.addEventListener("pointermove", updatePointer);
    frame.addEventListener("pointerdown", onPointerDown);
    frame.addEventListener("pointerup", onPointerUp);
    frame.addEventListener("pointercancel", onPointerCancel);
    frame.addEventListener("pointerleave", onPointerLeave);
    frame.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const intersectionObserver = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        if (!isVisible && frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        } else {
          startAnimation();
        }
      })
      : null;
    intersectionObserver?.observe(frame);
    resize();
    startAnimation();

    return () => {
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("resize", resize);
      frame.removeEventListener("pointermove", updatePointer);
      frame.removeEventListener("pointerdown", onPointerDown);
      frame.removeEventListener("pointerup", onPointerUp);
      frame.removeEventListener("pointercancel", onPointerCancel);
      frame.removeEventListener("pointerleave", onPointerLeave);
      frame.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="hero-scene" ref={frameRef} aria-hidden="true">
      <svg className="hero-scene-static" viewBox="0 0 360 320" focusable="false">
        <circle cx="180" cy="158" r="112" />
        <circle cx="180" cy="158" r="80" />
        <path d="m180 70 70 43-13 81-75 50-71-52-12-79 74-43 71 43-62 38-83-38 12 79 75-41 71 43-71 50-2-88 75-41M109 113l63 38 78-38m-88 151v-103" />
        <circle cx="180" cy="70" r="4" />
        <circle cx="250" cy="113" r="4" />
        <circle cx="237" cy="194" r="4" />
        <circle cx="162" cy="244" r="4" />
        <circle cx="91" cy="192" r="4" />
        <circle cx="79" cy="113" r="4" />
      </svg>
      <canvas className="hero-scene-canvas" ref={canvasRef} />
    </div>
  );
}
