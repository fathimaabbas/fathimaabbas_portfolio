import { Canvas } from '@react-three/fiber'
import DistortedSphere from './DistortedSphere'

function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={1} />
      <DistortedSphere />
    </Canvas>
  )
}

export default HeroCanvas