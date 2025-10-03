import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const canvas = document.getElementById('canvas')

// SCENE
const scene = new THREE.Scene()
scene.background = new THREE.Color('#F0F0F0')

// CAMERA
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.z = 5

// OBJECT
const geometry = new THREE.DodecahedronGeometry()
const material = new THREE.MeshLambertMaterial({ color: '#468585', emissive: '#468585' })

const matter = new THREE.Mesh(geometry, material)

const boxGeometry = new THREE.BoxGeometry(2, 0.1, 2)
const boxMaterial = new THREE.MeshStandardMaterial({ color: '#B4B4B3', emissive: '#B4B4B3' })
const box = new THREE.Mesh(boxGeometry, boxMaterial)
box.position.y = -1.5

scene.add(matter)
scene.add(box)

// LIGHT
const light = new THREE.SpotLight(0x006769, 100)
light.position.set(1, 1, 1)
scene.add(light)

// RENDERER
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(window.devicePixelRatio)

// ORBIT CONTROL
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.05
controls.enableZoom = true
controls.enablePan = true

// ANIMATE
function animate() {
  requestAnimationFrame(animate)
  
  matter.rotation.x += 0.01
  matter.rotation.y += 0.01
  
  box.rotation.x += 0.005
  controls.update()
  renderer.render(scene, camera)

}
animate()

// WINDOW RESIZING
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})