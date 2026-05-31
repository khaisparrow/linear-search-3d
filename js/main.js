// Mendaftarkan plugin GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. THREE.JS: SETUP BACKGROUND 3D (Lebih Malap & Cool)
// ==========================================
const canvas = document.querySelector('#canvas-3d');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Menggunakan kod warna cyan/indigo lembut untuk wireframe 3D
const geometry = new THREE.BoxGeometry(0.6, 0.6, 0.6);
const material = new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true });

const cubesCount = 25;
const cubesGroup = new THREE.Group();

for (let i = 0; i < cubesCount; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.x = (Math.random() - 0.5) * 12;
    mesh.position.y = (Math.random() - 0.5) * 12;
    mesh.position.z = (Math.random() - 0.5) * 10;
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;
    cubesGroup.add(mesh);
}
scene.add(cubesGroup);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate3D() {
    const elapsedTime = clock.getElapsedTime();
    cubesGroup.rotation.y = elapsedTime * 0.03; // Lebih perlahan supaya tidak mengganggu bacaan
    cubesGroup.rotation.x = elapsedTime * 0.01;
    renderer.render(scene, camera);
    requestAnimationFrame(animate3D);
}
animate3D();


// ==========================================
// 2. GSAP: ANIMASI ASAS PAGE
// ==========================================
gsap.from('.hero-text', { opacity: 0, y: 40, duration: 1.2, ease: 'power3.out' });

gsap.from('.box-item', {
    scrollTrigger: {
        trigger: '.array-container',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0, y: 20, scale: 0.8, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)'
});


// ==========================================
// 3. GSAP TIMELINE: SIMULASI SKROL LINEAR SEARCH
// ==========================================
const boxes = document.querySelectorAll('.sim-box');
const logText = document.querySelector('#live-log');
const pointer = document.querySelector('#search-pointer');

// Set posisi asal pointer di atas kotak pertama semasa mula-mula load
function susunPointerAsal() {
    if(boxes.length > 0) {
        const firstBox = boxes[0];
        pointer.style.width = `${firstBox.offsetWidth}px`;
        pointer.style.left = `${firstBox.offsetLeft}px`;
    }
}
window.addEventListener('load', susunPointerAsal);
window.addEventListener('resize', susunPointerAsal);

// Rantai Animasi Skrol Utama (Timeline)
const searchTL = gsap.timeline({
    scrollTrigger: {
        trigger: '#simulation-section',
        start: 'top 30%',       // Mula animasi apabila seksyen berada di bahagian atas skrin
        end: 'bottom 20%',       // Tamat bila hampir ke penghujung seksyen
        scrub: 0.5,             // Mengikat pergerakan pointer terus dengan roda skrol (smooth scrub)
        pin: true,              // 'Pin' atau kunci skrin di sini sehinggalah animasi carian selesai!
    }
});

// Fungsi pembantu untuk mengemas kini teks log secara dinamik semasa skrol
function updateLog(mesej, warnaClass) {
    logText.innerHTML = mesej;
    logText.className = `text-lg font-bold tracking-wide transition-colors duration-300 ${warnaClass}`;
}

// LANGKAH SEMAK INDEKS 0 (Nilai: 10)
searchTL.to(pointer, { left: () => boxes[0].offsetLeft, width: () => boxes[0].offsetWidth })
        .to(boxes[0], { borderColor: '#ef4444', backgroundColor: '#7f1d1d/40', duration: 0.5 }, "<")
        .to(boxes[0].querySelector('.status-text'), { textContent: "SALAH (10!=18)", color: "#ef4444" }, "<")
        .call(() => updateLog("Semak Indeks 0: Adakah nilai 10 bersamaan dengan sasaran 18? <span class='text-red-400'>Bukan!</span>", "text-red-400"))
        .to({}, { duration: 1 }); // Beri sedikit 'ruang' skrol sebelum ke kotak seterusnya

// LANGKAH SEMAK INDEKS 1 (Nilai: 82)
searchTL.to(pointer, { left: () => boxes[1].offsetLeft, width: () => boxes[1].offsetWidth })
        .to(boxes[1], { borderColor: '#ef4444', backgroundColor: '#7f1d1d/40', duration: 0.5 }, "<")
        .to(boxes[1].querySelector('.status-text'), { textContent: "SALAH (82!=18)", color: "#ef4444" }, "<")
        .call(() => updateLog("Semak Indeks 1: Adakah 82 == 18? <span class='text-red-400'>Bukan!</span> Komputer beralih ke elemen seterusnya.", "text-red-400"))
        .to({}, { duration: 1 });

// LANGKAH SEMAK INDEKS 2 (Nilai: 5)
searchTL.to(pointer, { left: () => boxes[2].offsetLeft, width: () => boxes[2].offsetWidth })
        .to(boxes[2], { borderColor: '#ef4444', backgroundColor: '#7f1d1d/40', duration: 0.5 }, "<")
        .to(boxes[2].querySelector('.status-text'), { textContent: "SALAH (5!=18)", color: "#ef4444" }, "<")
        .call(() => updateLog("Semak Indeks 2: Adakah 5 == 18? Masih <span class='text-red-400'>bukan</span>. Teruskan mencari...", "text-red-400"))
        .to({}, { duration: 1 });

// LANGKAH JUMPA INDEKS 3 (Nilai: 18) - BERJAYA!
searchTL.to(pointer, { left: () => boxes[3].offsetLeft, width: () => boxes[3].offsetWidth, backgroundColor: '#10b981', shadowColor: '#10b981' })
        .to(boxes[3], { borderColor: '#10b981', backgroundColor: '#064e3b/60', scale: 1.05, duration: 0.5 }, "<")
        .to(boxes[3].querySelector('.status-text'), { textContent: "JUMPA! (18==18)", color: "#10b981" }, "<")
        .call(() => updateLog("🎉 JUMPA! Indeks 3: Nilai 18 padat dengan sasaran! Gelung carian <span class='text-emerald-400'>DITAMATKAN</span>.", "text-emerald-400"))
        .to({}, { duration: 1.5 });