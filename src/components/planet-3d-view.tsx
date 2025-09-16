"use client";
import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface Planet3DViewProps {
  textureUrl: string;
  normalMapUrl?: string;
  cloudTextureUrl?: string;
  ringTextureUrl?: string;
  planetId: string;
}

export function Planet3DView({ textureUrl, normalMapUrl, cloudTextureUrl, ringTextureUrl, planetId }: Planet3DViewProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = planetId === 'saturn' ? 2.5 : 1.7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1.5);
    pointLight.position.set(5, 3, 5);
    scene.add(pointLight);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(textureUrl);
    texture.colorSpace = THREE.SRGBColorSpace;
    
    const material = new THREE.MeshStandardMaterial({ map: texture });
    
    if (normalMapUrl) {
        const normalMap = textureLoader.load(normalMapUrl);
        material.normalMap = normalMap;
        material.normalScale.set(0.5, 0.5);
    }
    
    const geometry = new THREE.SphereGeometry(1, 64, 64);
    const planet = new THREE.Mesh(geometry, material);
    scene.add(planet);

    let cloudMesh: THREE.Mesh | null = null;
    if (cloudTextureUrl) {
      const cloudTexture = textureLoader.load(cloudTextureUrl);
      const cloudMaterial = new THREE.MeshStandardMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      });
      const cloudGeometry = new THREE.SphereGeometry(1.02, 64, 64);
      cloudMesh = new THREE.Mesh(cloudGeometry, cloudMaterial);
      scene.add(cloudMesh);
    }
    
    let ringMesh: THREE.Mesh | null = null;
    if(ringTextureUrl) {
        const ringTexture = textureLoader.load(ringTextureUrl);
        const ringMaterial = new THREE.MeshBasicMaterial({
            map: ringTexture,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.9,
        });
        const ringGeometry = new THREE.RingGeometry(1.3, 2.2, 64);
        const pos = ringGeometry.attributes.position;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++){
            v3.fromBufferAttribute(pos, i);
            (ringGeometry.attributes.uv as THREE.BufferAttribute).setXY(i, v3.length() < 1.75 ? 0 : 1, 1);
        }

        ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
        ringMesh.rotation.x = Math.PI / 2;
        scene.add(ringMesh);
    }


    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 4;
    controls.maxPolarAngle = 3 * Math.PI / 4;

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      planet.rotation.y += 0.001;
      if (cloudMesh) {
        cloudMesh.rotation.y += 0.0012;
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
        if(currentMount){
            camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        }
    }
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
      if (normalMapUrl) (material.normalMap as THREE.Texture)?.dispose();
      if(cloudMesh) {
          (cloudMesh.material as THREE.MeshStandardMaterial).dispose();
          (cloudMesh.material as THREE.MeshStandardMaterial).map?.dispose();
          cloudMesh.geometry.dispose();
      }
      if(ringMesh) {
          (ringMesh.material as THREE.MeshBasicMaterial).dispose();
          (ringMesh.material as THREE.MeshBasicMaterial).map?.dispose();
          ringMesh.geometry.dispose();
      }
    };
  }, [textureUrl, normalMapUrl, cloudTextureUrl, ringTextureUrl, planetId]);

  return <div ref={mountRef} className="w-full h-64 md:h-80 aspect-square mx-auto" />;
}
