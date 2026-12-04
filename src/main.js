import './style.css'
import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js'

const loadingScreen = document.querySelector('.loading-screen')

const progressFill = document.querySelector('.progress-fill')

const progressText = document.querySelector('.progress-text')

//loading-manager
//Loading Manager
const loadingManager = new THREE.LoadingManager()

 loadingManager.onStart = () =>{
  console.log("Loading Started" )
 }

 loadingManager.onProgress = (url, loaded , total) =>{
  const progress = (loaded / total) * 100

    progressFill.style.width = `${progress}%`

    progressText.textContent = `${Math.round(progress)}%`
 }

 loadingManager.onLoad = () => {
    progressText.textContent = "100%"

    setTimeout(() => {
        loadingScreen.style.display = 'none'
    }, 500)
 }

 // Loading Error
loadingManager.onError = (url) => {
    console.log("Error loading:", url)
}

//Texture- Loader
const textureLoader = new THREE.TextureLoader(loadingManager)
const texture = textureLoader.load(
 "/images/sun.png"
)

const textureMercury = textureLoader.load(
  "/images/mercury.png"
)

const textureEarth = textureLoader.load(
  "/images/earth.png"
)

const textureVenus = textureLoader.load(
  "/images/venus.png"
)

const matcapTexture = textureLoader.load("/materials/sun.png")
matcapTexture.colorSpace = THREE.SRGBColorSpace


//Environment
const exrLoader = new EXRLoader()
exrLoader.load('/night.exr', (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping
  scene.environment = texture
  scene.background = texture
})


//scene
const scene = new THREE.Scene()

// //GridHelper
// const gridHelper = new THREE.GridHelper(40,25)
// scene.add(gridHelper)

// //AxesHelper
// const axesHelper = new THREE.AxesHelper(10)
// scene.add(axesHelper)


//Mesh
const sunGeometry = new THREE.SphereGeometry(4,32,32)
const sunMaterial = new THREE.MeshBasicMaterial({
    map: texture,
  //  matcap: matcapTexture,
    // wireframe: true,
})

const mercuryGeometry = new THREE.SphereGeometry(2,32,32)
const mercuryMaterial = new THREE.MeshBasicMaterial({
   map: textureMercury,
   
    // wireframe: true,
})

const venusGeometry = new THREE.SphereGeometry(2,32,32)
const venusMaterial = new THREE.MeshBasicMaterial({
   map: textureVenus,
    // wireframe: true,
})

const earthGeometry = new THREE.SphereGeometry(2.5,32,32)
const earthMaterial = new THREE.MeshBasicMaterial({
    map: textureEarth,
    // wireframe: true,
})

// const orbitGeometry = new THREE.TorusGeometry(7, .08712, 2, 100)
// const orbitMaterial = new THREE.MeshBasicMaterial({
//   color: "#ec5454",
//   wireframe: true
// })




const sun = new THREE.Mesh(sunGeometry, sunMaterial)

const mercury = new THREE.Mesh(mercuryGeometry, mercuryMaterial)

const venus = new THREE.Mesh(venusGeometry, venusMaterial)

const earth = new THREE.Mesh(earthGeometry, earthMaterial)



// const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial)
// const orbitVenus = new THREE.Mesh(orbitGeometry, orbitMaterial)
// const orbitEarth = new THREE.Mesh(orbitGeometry, orbitMaterial)


sun.position.set(0,0,0)
// orbit.position.set(0,1,0)
// orbit.rotation.x = Math.PI/2
// orbitVenus.rotation.x = Math.PI/2
// orbitVenus.position.set(0,1,0)
// orbitVenus.scale.set(2,2,2)
// orbitEarth.rotation.x = Math.PI/2
// orbitEarth.position.set(0,1,0)
// orbitEarth.scale.set(3.5,3.5,3.5)

// mercury.position.x = 7
// venus.position.x = 14
// earth.position.x = 24.5

// scene.add(orbit, orbitEarth, orbitVenus)
scene.add(mercury, venus, earth,)

scene.add(sun)


//Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth/window.innerHeight,
    0.1,
    100
)

camera.position.set(0,20,10)
camera.lookAt(0,0,0)



scene.add(camera)

//Renderer
const canvas = document.querySelector("#webgl")
const renderer = new THREE.WebGLRenderer({canvas})
renderer.setSize(window.innerWidth, window.innerHeight)

renderer.render(scene, camera)

//resizing
window.addEventListener('resize' , ()=>{
   camera.aspect = window.innerWidth/window.innerHeight

   camera.updateProjectionMatrix()

   renderer.setSize(window.innerWidth, window.innerHeight)

  
})

//lil-gui camera control
const gui = new GUI()
const cameraFolder = gui.addFolder("Camera Position")

const updateCameraLook = () => {
  camera.lookAt(0,0,0)
}

cameraFolder.add(camera.position, 'x', -50, 50, 0.5).onChange(updateCameraLook)
cameraFolder.add(camera.position, 'y', -50, 50, 0.5).onChange(updateCameraLook)
cameraFolder.add(camera.position, 'z', -50, 50, 0.5).onChange(updateCameraLook)

//OrbitControls
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.target.set(0,0,0)



let mercuryAngle = 0
const orbitRadius = 7

let earthAngle = 0
const earthOrbitRadius = 24.5

let venusAngle = 0
const venusOrbitRadius = 14


function animate(){
    requestAnimationFrame(animate)

    // Rotation (apni axis par spin)
  mercury.rotation.y += 0.02

  // Revolution (orbit ring ke saath sun ke chaar on taraf)
  mercuryAngle += 0.01
  mercury.position.x = Math.cos(mercuryAngle) * orbitRadius
  mercury.position.z = Math.sin(mercuryAngle) * orbitRadius
  mercury.position.y = 1

   // Rotation (apni axis par spin)
  earth.rotation.y += 0.02

  // Revolution (orbit ring ke saath sun ke chaar on taraf)
  earthAngle += 0.0005
  earth.position.x = Math.cos(mercuryAngle) * earthOrbitRadius
  earth.position.z = Math.sin(mercuryAngle) * earthOrbitRadius
  earth.position.y = 1

    // Rotation (apni axis par spin)
  venus.rotation.y += 0.02

  // Revolution (orbit ring ke saath sun ke chaar on taraf)
  venusAngle += 0.002
  venus.position.x = Math.cos(venusAngle) * venusOrbitRadius
  venus.position.z = Math.sin(venusAngle) * venusOrbitRadius
  venus.position.y = 1

    sun.rotation.y += 0.05
    renderer.render(scene, camera)
    controls.update()
}

animate()
