import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import DistortedSphere from '../components/3d/DistortedSphere'

function ThreeTest() {
  return (
    <div className="w-full h-screen bg-gray-100 dark:bg-gray-900">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 3]} intensity={1} />
        <DistortedSphere />
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
    </div>
  )
}

export default ThreeTest