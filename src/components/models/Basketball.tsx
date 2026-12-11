import * as THREE from "three";
import { useMemo } from "react";

type BasketballProps = {
  color?: string;
  seamColor?: string;
  badgeColor?: string;
};

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function Basketball({
  color = "#ff5d00",
  seamColor = "#121212",
  badgeColor = "#ffaa00",
}: BasketballProps) {
  const bumpTexture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 512, 512);

    let seed = 1;
    for (let i = 0; i < 35000; i++) {
      const x = pseudoRandom(seed++) * 512;
      const y = pseudoRandom(seed++) * 512;
      const r = pseudoRandom(seed++) * 1.4 + 0.6;
      ctx.fillStyle = pseudoRandom(seed++) > 0.48 ? "#ffffff" : "#000000";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 3);
    return tex;
  }, []);

  const ballGeometry = useMemo(() => new THREE.SphereGeometry(1.35, 64, 64), []);

  const ballMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(color),
        roughness: 0.35,
        metalness: 0.06,
        bumpMap: bumpTexture || undefined,
        bumpScale: 0.009,
        clearcoat: 0.4,
        clearcoatRoughness: 0.18,
      }),
    [color, bumpTexture]
  );

  const seamMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(seamColor),
        roughness: 0.75,
        metalness: 0.1,
      }),
    [seamColor]
  );

  const badgeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(badgeColor),
        roughness: 0.15,
        metalness: 0.95,
      }),
    [badgeColor]
  );

  const equatorSeam = useMemo(() => new THREE.TorusGeometry(1.354, 0.024, 16, 128), []);
  const sideArcSeam = useMemo(() => new THREE.TorusGeometry(1.48, 0.022, 16, 128), []);
  const badgeGeometry = useMemo(() => new THREE.CylinderGeometry(0.32, 0.32, 0.02, 32), []);

  return (
    <group name="basketball">
      <group name="part-ball">
        {/* Main Leather Sphere */}
        <mesh name="ball-sphere" geometry={ballGeometry} material={ballMaterial} />

        {/* Horizontal Seam (Equator) */}
        <mesh name="seam-equator" geometry={equatorSeam} material={seamMaterial} rotation-x={Math.PI / 2} />

        {/* Vertical Seam (Meridian 1) */}
        <mesh name="seam-meridian" geometry={equatorSeam} material={seamMaterial} rotation-y={Math.PI / 2} />

        {/* Side Arcs */}
        <mesh
          name="seam-arc-right"
          geometry={sideArcSeam}
          material={seamMaterial}
          position={[0.62, 0, 0]}
          rotation-y={Math.PI / 2}
          rotation-x={0.4}
        />
        <mesh
          name="seam-arc-left"
          geometry={sideArcSeam}
          material={seamMaterial}
          position={[-0.62, 0, 0]}
          rotation-y={Math.PI / 2}
          rotation-x={-0.4}
        />

        {/* Metallic Gold BCB Pro Emblem Badge */}
        <mesh
          name="badge-emblem"
          geometry={badgeGeometry}
          material={badgeMaterial}
          position={[0, 0, 1.34]}
          rotation-x={Math.PI / 2}
        />
      </group>
    </group>
  );
}
