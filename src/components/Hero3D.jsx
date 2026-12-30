
import { useEffect, useRef } from "react";

import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  WebGLRenderer,
  MathUtils,
} from "three";

function Hero3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene
    const scene = new Scene();
    scene.background = null;

    // Camera
    const camera = new PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.set(0, 0, 5);

    // Renderer
    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new AmbientLight(0xffffff, 0.5));

    const directionalLight = new DirectionalLight(
      new Color("#ffe1b5"),
      1.5
    );

    directionalLight.position.set(3, 4, 5);
    scene.add(directionalLight);

    const pointLight = new PointLight(
      new Color("#d69b48"),
      4
    );

    pointLight.position.set(-3, 2, -2);
    scene.add(pointLight);

    // Chocolate group
    const chocolateGroup = new Group();

    chocolateGroup.rotation.set(0.3, -0.4, 0.1);

    scene.add(chocolateGroup);

    // Chocolate base
    const baseGeometry = new BoxGeometry(
      2.5,
      0.28,
      1.5
    );

    const baseMaterial = new MeshStandardMaterial({
      color: "#351006",
      roughness: 0.42,
    });

    const base = new Mesh(
      baseGeometry,
      baseMaterial
    );

    base.castShadow = true;

    chocolateGroup.add(base);

    // Chocolate pieces
    const piecesGeometry = new BoxGeometry(
      0.72,
      0.16,
      0.65
    );

    const piecesMaterial = new MeshPhysicalMaterial({
      color: "#481509",
      roughness: 0.38,
      clearcoat: 0.25,
    });

    for (let i = 0; i < 6; i++) {
      const piece = new Mesh(
        piecesGeometry,
        piecesMaterial
      );

      piece.position.set(
        (i % 3 - 1) * 0.76,
        0.21,
        (Math.floor(i / 3) - 0.5) * 0.7
      );

      piece.castShadow = true;

      chocolateGroup.add(piece);
    }

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();

      mouseX =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

      mouseY =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    container.addEventListener(
      "pointermove",
      handlePointerMove
    );

    // Animation
    let animationId;
    const clock = {
      start: performance.now(),
    };

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsed =
        (performance.now() - clock.start) / 1000;

      chocolateGroup.rotation.y = MathUtils.lerp(
        chocolateGroup.rotation.y,
        mouseX * 0.35,
        0.04
      );

      chocolateGroup.rotation.x = MathUtils.lerp(
        chocolateGroup.rotation.x,
        -mouseY * 0.2,
        0.04
      );

      chocolateGroup.position.y =
        Math.sin(elapsed * 1.4) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Responsive resizing
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);

      resizeObserver.disconnect();

      container.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      baseGeometry.dispose();
      piecesGeometry.dispose();

      baseMaterial.dispose();
      piecesMaterial.dispose();

      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-three-container" />;
}

export default Hero3D;
