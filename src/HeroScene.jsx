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

export default function HeroScene() {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    const context = canvas?.getContext("2d", { alpha: true });

    if (!canvas || !frame || !context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compactPointer = window.matchMedia("(pointer: coarse)").matches;
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let lastFrameTime = 0;
    let isVisible = true;
    let isDragging = false;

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
      const idleRotation = reducedMotion ? 0 : time * 0.00012;
      const rotateY = idleRotation + pointerCurrent.x * 0.34;
      const rotateX = idleRotation * 0.72 + pointerCurrent.y * 0.28;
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

      projected.forEach(({ x, y, z }) => {
        context.beginPath();
        context.arc(x, y, z > 0 ? 2.1 : 1.35, 0, Math.PI * 2);
        context.fillStyle = z > 0 ? "#d4eaff" : "#8e8aac";
        context.shadowBlur = z > 0 ? 12 : 0;
        context.shadowColor = "#65baff";
        context.fill();
        context.shadowBlur = 0;
      });

      if (!reducedMotion) {
        const particleCount = compactPointer ? 12 : 22;
        for (let index = 0; index < particleCount; index += 1) {
          const angle = index * 2.399;
          const radius = size * (0.62 + ((index * 37) % 31) / 50);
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
        draw(time);
      }
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!reducedMotion && isVisible && !document.hidden && !frameId) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const updatePointer = (event) => {
      if (event.pointerType === "touch" && !isDragging) return;
      const bounds = frame.getBoundingClientRect();
      pointerTarget.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointerTarget.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };

    const onPointerDown = (event) => {
      if (event.pointerType === "touch" || event.pointerType === "pen") {
        isDragging = true;
        updatePointer(event);
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      pointerTarget.x = 0;
      pointerTarget.y = 0;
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
    frame.addEventListener("pointercancel", onPointerUp);
    frame.addEventListener("pointerleave", onPointerLeave);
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
      frame.removeEventListener("pointercancel", onPointerUp);
      frame.removeEventListener("pointerleave", onPointerLeave);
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
