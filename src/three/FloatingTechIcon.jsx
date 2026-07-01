import { Float, Html } from "@react-three/drei";

function FloatingTechIcon({
  icon,
  position = [0, 0, 0],
  floatSpeed = 3,
  rotationIntensity = 1.2,
  floatIntensity = 1.8,
}) {
  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={rotationIntensity}
      floatIntensity={floatIntensity}
    >
      <group position={position}>
        <Html center>
          <div className="floating-tech-icon">
            {icon}
          </div>
        </Html>
      </group>
    </Float>
  );
}

export default FloatingTechIcon;