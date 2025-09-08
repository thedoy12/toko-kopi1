
// Coffee3D.jsx
// ---
// Cara pakai:
// 1) npm i three @react-three/fiber @react-three/drei
// 2) Simpan model 3D Anda sebagai "/public/coffee.glb"
//    (bisa ambil gratis dari Sketchfab/CGTrader/Poly Pizza, export/convert ke .glb)
// 3) Import dan pakai <Coffee3D /> di halaman mana pun (mis. About.jsx / Hero.jsx)
// 4) Komponen ini sudah auto-rotate, ada kontrol drag/zoom, lighting, environment, dan shadow.

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, ContactShadows, Html } from "@react-three/drei";

function CoffeeModel(props) {
  const group = useRef();
  const { scene } = useGLTF("/coffee.glb");

  // Animasi rotasi halus (tambahan selain autoRotate dari OrbitControls)
  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.15; // pelan & searah jarum jam
  });

  return (
    <group ref={group} {...props}>
      <primitive object={scene} />
    </group>
  );
}

function Loader() {
  return (
    <Html center>
      <div style={{
        background: "rgba(0,0,0,0.6)",
        color: "white",
        padding: "10px 14px",
        borderRadius: 12,
        fontSize: 14,
        backdropFilter: "blur(6px)",
      }}>
        Memuat model kopi 3D...
      </div>
    </Html>
  );
}

export default function Coffee3D() {
  return (
    <div className="w-full h-[70vh] md:h-[80vh] rounded-2xl overflow-hidden shadow-xl">
      <Canvas
        camera={{ position: [0.8, 0.9, 2.2], fov: 45 }}
        gl={{ antialias: true, preserveDrawingBuffer: false }}
      >
        <Suspense fallback={<Loader />}> 
          {/* Environment HDRI bawaan (city = soft reflections) */}
          <Environment preset="city" />

          {/* Model */}
          <CoffeeModel position={[0, 0.1, 0]} scale={1.2} />

          {/* Pencahayaan tambahan */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[2, 3, 2]} intensity={1.5} />

          {/* Ground shadow yang lembut */}
          <ContactShadows
            position={[0, -0.05, 0]}
            opacity={0.45}
            scale={6}
            blur={2.8}
            far={3}
          />

          {/* Kontrol kamera */}
          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            enablePan={false}
            minDistance={1.2}
            maxDistance={4.0}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={(3 * Math.PI) / 4}
            autoRotate
            autoRotateSpeed={0.6}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Opsional: preload agar lebih cepat saat pertama tampil
useGLTF.preload("/coffee.glb");
