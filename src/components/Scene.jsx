import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

const gold = <meshStandardMaterial color="#c9a24b" metalness={1} roughness={0.28} />
const stone = <meshStandardMaterial color="#1d2a25" metalness={0.7} roughness={0.35} />
const glow = <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.6} />

function Rig({ children }) {
  const g = useRef()
  useFrame(({ pointer }) => {
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, pointer.x * 0.18, 0.04)
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -pointer.y * 0.08, 0.04)
  })
  return <group ref={g}>{children}</group>
}

// Stylised guardian sculpture: seated robed figure, crown, halo and raised hands (original, abstract design).
function Guardian({ position, rotY = 0, s = 1 }) {
  return (
    <group position={position} rotation={[0, rotY, 0]} scale={s}>
      <mesh position={[0, -1.5, 0]}><cylinderGeometry args={[1.3, 1.5, 0.35, 6]} />{gold}</mesh>
      <mesh position={[0, -1.2, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.05, 0.08, 12, 48]} />{glow}</mesh>
      <mesh position={[0, -0.35, 0]}><coneGeometry args={[1, 2, 40]} />{stone}</mesh>
      <mesh position={[0, 0.15, 0.3]}><torusGeometry args={[0.55, 0.06, 12, 48]} />{gold}</mesh>
      {[-1, 1].map(x => <mesh key={x} position={[x * 0.55, 0.3, 0.25]} rotation={[0.3, 0, x * -0.6]}><capsuleGeometry args={[0.1, 0.7, 8, 16]} />{gold}</mesh>)}
      <mesh position={[0, 1, 0]}><sphereGeometry args={[0.36, 40, 40]} />{gold}</mesh>
      <mesh position={[0, 1.5, 0]}><coneGeometry args={[0.32, 0.55, 8]} />{gold}</mesh>
      <mesh position={[0, 1.1, -0.2]}><torusGeometry args={[0.85, 0.04, 12, 64]} />{glow}</mesh>
      <pointLight position={[0, 1, 1.5]} color="#10b981" intensity={6} distance={7} />
    </group>
  )
}

function Shapes() {
  const items = [[-3.6, 2, -3, 'ico'], [3.8, 1.2, -2, 'oct'], [-2.2, -1.6, -1, 'knot'], [2.6, -1.8, -4, 'ico'], [0.2, 3.2, -6, 'oct']]
  return items.map(([x, y, z, t], i) => (
    <Float key={i} speed={1.2 + i * 0.2} rotationIntensity={1.4} floatIntensity={1.6} position={[x, y, z]}>
      <mesh castShadow scale={0.55 + (i % 3) * 0.15}>
        {t === 'ico' ? <icosahedronGeometry args={[1, 0]} /> : t === 'oct' ? <octahedronGeometry args={[1, 0]} /> : <torusKnotGeometry args={[0.7, 0.2, 128, 16]} />}
        <meshPhysicalMaterial color={i % 2 ? '#c7cdd1' : '#0f8a64'} metalness={1} roughness={0.15} clearcoat={1} envMapIntensity={1.2} />
      </mesh>
    </Float>
  ))
}

export default function Scene() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 0, 9], fov: 50 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <color attach="background" args={['#0b0d0c']} />
        <fog attach="fog" args={['#0b0d0c', 9, 26]} />
        <ambientLight intensity={0.25} />
        <spotLight position={[0, 10, 6]} angle={0.5} penumbra={1} intensity={90} color="#fff1c9" castShadow />
        <pointLight position={[-8, 2, 2]} intensity={40} color="#10b981" />
        <pointLight position={[8, 2, 2]} intensity={30} color="#d4af37" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2} position={[0, 5, -5]} scale={[12, 3, 1]} color="#fff1c9" />
          <Lightformer form="ring" intensity={3} position={[-6, 0, 2]} scale={4} color="#10b981" />
          <Lightformer form="rect" intensity={2} position={[6, 1, 2]} scale={[2, 8, 1]} color="#d4af37" />
        </Environment>
        <Rig>
          <Shapes />
          <Guardian position={[-10, -1.2, -9]} rotY={0.5} s={1.5} />
          <Guardian position={[-4.8, -1.2, -12]} rotY={0.2} s={1.5} />
          <Guardian position={[4.8, -1.2, -12]} rotY={-0.2} s={1.5} />
          <Guardian position={[10, -1.2, -9]} rotY={-0.5} s={1.5} />
          <Sparkles count={120} scale={[24, 12, 14]} size={3} speed={0.3} color="#d4af37" opacity={0.7} />
          <Sparkles count={80} scale={[24, 12, 14]} size={2.5} speed={0.4} color="#10b981" />
          <ContactShadows position={[0, -3.2, -4]} opacity={0.6} scale={30} blur={2.8} far={8} color="#000" />
        </Rig>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/80" />
    </div>
  )
}
