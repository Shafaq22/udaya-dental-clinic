/**
 * 3D Three.js Interactive Medical & Dental Scene
 * Udaya Children & Dental Hospital
 */

(function () {
  'use strict';

  // Wait for DOM and Three.js to load
  window.addEventListener('DOMContentLoaded', initThreeScene);

  function initThreeScene() {
    const container = document.getElementById('three-canvas-container');
    if (!container || typeof THREE === 'undefined') return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // 2. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x0fb5ba, 1.8);
    mainLight.position.set(10, 15, 10);
    scene.add(mainLight);

    const accentLight = new THREE.PointLight(0xff6b9d, 2.2, 50);
    accentLight.position.set(-10, -10, 8);
    scene.add(accentLight);

    const topLight = new THREE.DirectionalLight(0xffffff, 1.2);
    topLight.position.set(0, 20, 5);
    scene.add(topLight);

    // 3. Create Stylized 3D Tooth Model Geometry Group
    const toothGroup = new THREE.Group();

    // Tooth crown (smooth rounded shape)
    const crownGeo = new THREE.SphereGeometry(1.6, 32, 24);
    crownGeo.scale(1.2, 1.1, 1.0);
    
    // Tooth material (pearl / dental porcelain shader finish)
    const toothMat = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      emissive: 0x0a3238,
      specular: 0x0fb5ba,
      shininess: 90,
      transparent: true,
      opacity: 0.92
    });

    const crownMesh = new THREE.Mesh(crownGeo, toothMat);
    crownMesh.position.y = 0.4;
    toothGroup.add(crownMesh);

    // Tooth Roots (left root & right root)
    const rootGeo = new THREE.ConeGeometry(0.5, 1.8, 16);

    const rootLeft = new THREE.Mesh(rootGeo, toothMat);
    rootLeft.position.set(-0.65, -1.1, 0);
    rootLeft.rotation.z = 0.2;
    toothGroup.add(rootLeft);

    const rootRight = new THREE.Mesh(rootGeo, toothMat);
    rootRight.position.set(0.65, -1.1, 0);
    rootRight.rotation.z = -0.2;
    toothGroup.add(rootRight);

    // Position Tooth Group in 3D Space
    toothGroup.position.set(4.2, 0.8, 0);
    scene.add(toothGroup);

    // 4. Create Floating 3D Medical Care Ring / Torus
    const ringGeo = new THREE.TorusGeometry(2.8, 0.12, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x0fb5ba,
      metalness: 0.6,
      roughness: 0.2,
      emissive: 0x0fb5ba,
      emissiveIntensity: 0.2
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(4.2, 0.6, -1);
    ringMesh.rotation.x = Math.PI / 3;
    scene.add(ringMesh);

    // 5. Create 3D Heart / Pediatric Symbol Group
    const heartGroup = new THREE.Group();
    const heartShape = new THREE.Shape();
    const x = 0, y = 0;
    heartShape.moveTo(x + 0.25, y + 0.25);
    heartShape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y);
    heartShape.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35);
    heartShape.bezierCurveTo(x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95);
    heartShape.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35);
    heartShape.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y);
    heartShape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);

    const extrudeSettings = { depth: 0.2, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.08, bevelThickness: 0.08 };
    const heartGeo = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    const heartMat = new THREE.MeshPhongMaterial({ color: 0xff6b9d, shininess: 80, specular: 0xffa0c2 });
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    heartMesh.scale.set(1.2, 1.2, 1.2);
    heartMesh.rotation.x = Math.PI;
    heartGroup.add(heartMesh);
    heartGroup.position.set(-4.5, -0.5, 0);
    scene.add(heartGroup);

    // 6. Interactive 3D Particle Field
    const particleCount = 120;
    const particlesGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      scales[i] = Math.random() * 0.12 + 0.04;
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle texture canvas
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 64; pCanvas.height = 64;
    const pCtx = pCanvas.getContext('2d');
    const grad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(15, 181, 186, 1)');
    grad.addColorStop(0.5, 'rgba(255, 107, 157, 0.6)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 64, 64);
    const pTexture = new THREE.CanvasTexture(pCanvas);

    const pMat = new THREE.PointsMaterial({
      size: 0.45,
      map: pTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(particlesGeo, pMat);
    scene.add(particleSystem);

    // 7. Mouse Interactivity Variables
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.001;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.001;
    });

    // 8. Animation Loop
    let clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera target transition
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      camera.position.x = targetX * 3;
      camera.position.y = -targetY * 3;
      camera.lookAt(scene.position);

      // Rotate Tooth Group
      toothGroup.rotation.y = elapsedTime * 0.5 + targetX * 2;
      toothGroup.rotation.x = Math.sin(elapsedTime * 0.7) * 0.1 + targetY;
      toothGroup.position.y = 0.8 + Math.sin(elapsedTime * 1.5) * 0.25;

      // Rotate Medical Torus Ring
      ringMesh.rotation.z = elapsedTime * 0.3;
      ringMesh.rotation.y = elapsedTime * 0.2;

      // Rotate Pediatric Heart
      heartGroup.rotation.y = Math.sin(elapsedTime * 0.8) * 0.4 - targetX * 1.5;
      heartGroup.position.y = -0.5 + Math.cos(elapsedTime * 1.3) * 0.2;

      // Animate Particles
      particleSystem.rotation.y = elapsedTime * 0.05 + targetX * 0.5;
      particleSystem.rotation.x = elapsedTime * 0.03 + targetY * 0.5;

      renderer.render(scene, camera);
    }

    animate();

    // 9. Window Resize Handler
    window.addEventListener('resize', () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  }
})();
