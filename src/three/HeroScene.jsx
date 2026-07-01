import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import FloatingTechIcon from "./FloatingTechIcon";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaPython,
  FaJava,
} from "react-icons/fa";

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 3, 3]} intensity={1.3} />
      <pointLight position={[-3, -3, -3]} intensity={1.8} color="#7c3aed" />

      <FloatingTechIcon
        icon={<FaHtml5 style={{ color: "#E34F26" }} />}
        position={[-2.5, 1.8, 0]}
        floatSpeed={3.2}
        rotationIntensity={1.2}
        floatIntensity={2}
      />

      <FloatingTechIcon
        icon={<FaCss3Alt style={{ color: "#1572B6" }} />}
        position={[2.3, 1.4, -0.2]}
        floatSpeed={3.6}
        rotationIntensity={1.1}
        floatIntensity={1.9}
      />

      <FloatingTechIcon
        icon={<FaJs style={{ color: "#F7DF1E" }} />}
        position={[-2.8, -1.3, 0.1]}
        floatSpeed={3.4}
        rotationIntensity={1.3}
        floatIntensity={2.1}
      />

      <FloatingTechIcon
        icon={<FaReact style={{ color: "#61DAFB" }} />}
        position={[0.2, 0.2, 0]}
        floatSpeed={4}
        rotationIntensity={1.4}
        floatIntensity={2.2}
      />

      <FloatingTechIcon
        icon={<FaGithub style={{ color: "#ffffff" }} />}
        position={[2.7, -1.6, -0.1]}
        floatSpeed={3.3}
        rotationIntensity={1.2}
        floatIntensity={2}
      />

      <FloatingTechIcon
        icon={<FaPython style={{ color: "#3776AB" }} />}
        position={[-0.6, 2.5, -0.3]}
        floatSpeed={3.7}
        rotationIntensity={1.1}
        floatIntensity={1.8}
      />

      <FloatingTechIcon
        icon={<FaJava style={{ color: "#f89820" }} />}
        position={[1.2, -2.2, -0.2]}
        floatSpeed={3.5}
        rotationIntensity={1.15}
        floatIntensity={2}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}

export default HeroScene;