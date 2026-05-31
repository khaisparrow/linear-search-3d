// Mendaftarkan plugin GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. THREE.JS: SETUP BACKGROUND 3D
// ==========================================
const canvas = document.querySelector('#canvas-3d');
const scene = new THREE.Scene();

// Kamera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Objek 3D: Kita buat sekumpulan 'Cubes' terapung yang mewakili elemen data (Array)
const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
const material = new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true });

const cubesCount = 30;
const cubesGroup = new THREE.Group();

for (let i = 0; i < cubesCount; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    // Letakkan secara rawak dalam ruang 3D
    mesh.position.x = (Math.random() - 0.5) * 10;
    mesh.position.y = (Math.random() - 0.5) * 10;
    mesh.position.z = (Math.random() - 0.5) * 10;
    
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;
    
    cubesGroup.add(mesh);
}
scene.add(cubesGroup);

// Pencahayaan ringkas (jika tukar material kepada MeshStandardMaterial nanti)
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(1, 1, 1).normalize();
scene.add(light);

// Resizing Window
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Loop Animasi Three.js
const clock = new THREE.Clock();

function animate3D() {
    const elapsedTime = clock.getElapsedTime();
    
    // Putaran perlahan berterusan untuk objek 3D
    cubesGroup.rotation.y = elapsedTime * 0.05;
    cubesGroup.rotation.x = elapsedTime * 0.02;

    renderer.render(scene, camera);
    requestAnimationFrame(animate3D);
}
animate3D();


// ==========================================
// 2. GSAP SCROLLTRIGGER: ANIMASI SKROL WEB
// ==========================================

// Animasi Teks Hero semasa mula buka page
gsap.from('.hero-text', {
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: 'power4.out'
});

// Interaksi Skrol: Gerakkan Objek 3D mengikut skrol (Kesan Parallax)
gsap.to(cubesGroup.position, {
    z: 2,
    y: 1,
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1 // Mengikat pergerakan terus kepada posisi skrol penunjuk tetikus/jari
    }
});

// Section 2: Kotak Array muncul satu-satu (Stagger) apabila diskrol masuk
gsap.from('.box-item', {
    scrollTrigger: {
        trigger: '.array-container',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    scale: 0.5,
    duration: 0.6,
    stagger: 0.15, // Jeda masa antara setiap kotak muncul
    ease: 'back.out(1.7)'
});

// Section 3: Langkah-langkah carian muncul secara Fade In dari kiri
gsap.from('.step-card', {
    scrollTrigger: {
        trigger: '.step-card',
        start: 'top 75%',
    },
    opacity: 0,
    x: -50,
    duration: 0.8,
    stagger: 0.3,
    ease: 'power2.out'
});