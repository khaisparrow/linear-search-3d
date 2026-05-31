gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. THREE.JS BACKGROUND
// ==========================================
const canvas = document.querySelector('#canvas-3d');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
const material = new THREE.MeshBasicMaterial({ color: 0x4f46e5, wireframe: true });
const cubesGroup = new THREE.Group();

for (let i = 0; i < 20; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    cubesGroup.add(mesh);
}
scene.add(cubesGroup);

function animate() {
    cubesGroup.rotation.y += 0.002;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();

// ==========================================
// 2. LOGIK PENYELARASAN INTERAKTIF (GSAP TIMELINE)
// ==========================================
const boxes = document.querySelectorAll('.sim-box');
const logText = document.querySelector('#live-log');
const pointer = document.querySelector('#search-pointer');
const dynamicFlow = document.querySelector('#dynamic-flow');

function resetPointer() {
    if(boxes.length > 0) {
        pointer.style.width = `${boxes[0].offsetWidth}px`;
        pointer.style.left = `${boxes[0].offsetLeft}px`;
    }
}
window.addEventListener('load', resetPointer);
window.addEventListener('resize', resetPointer);

// Fungsi utiliti untuk reset gayaan elemen dalam sistem kembara
function clearHighlights() {
    document.querySelectorAll('.code-line').forEach(el => el.classList.remove('code-active'));
    document.querySelectorAll('rect, polygon').forEach(el => {
        el.setAttribute('fill', '#1e293b');
        el.setAttribute('stroke', '#475569');
    });
    dynamicFlow.classList.add('hidden');
}

function highlightCode(id) {
    const el = document.getElementById(id);
    if(el) el.classList.add('code-active');
}

function highlightFlow(id, strokeColor = '#f59e0b', fillColor = '#334155') {
    const el = document.getElementById(id);
    if(el) {
        el.setAttribute('stroke', strokeColor);
        el.setAttribute('fill', fillColor);
    }
}

// TIMELINE UTAMA YANG DIPIN PADA SKROL
const masterTL = gsap.timeline({
    scrollTrigger: {
        trigger: '#simulation-section',
        start: 'top top',
        end: '+=2500', // Memberi ruang skrol yang mencukupi untuk simulasi langkah demi langkah
        scrub: 0.5,
        pin: true,
        invalidateOnRefresh: true
    }
});

// LANGKAH AWALAN: MULA & INIT
masterTL.call(() => {
    clearHighlights();
    highlightCode('p-mula');
    highlightCode('p-set');
    highlightCode('p-isytihar');
    highlightFlow('flow-mula', '#06b6d4', '#0f172a');
    highlightFlow('flow-init', '#06b6d4', '#0f172a');
    logText.innerHTML = "Sistem diaktifkan. Memori senarai <span class='text-cyan-400'>L</span> disediakan dan indeks diset kepada <span class='text-amber-400'>i = 0</span>.";
})
.to({}, { duration: 1 });

// ITERASI PEMERIKSAAN KOTAK DEMI KOTAK (LOOP)
const dataSemakan = [
    { idx: 0, val: 10, msg: "Memeriksa Indeks 0. Adakah 10 == 18? <span class='text-red-400'>Salah!</span> Komputer akan menambah nilai indeks.", found: false },
    { idx: 1, val: 82, msg: "Beralih ke Indeks 1. Adakah 82 == 18? <span class='text-red-400'>Bukan!</span> Syarat tidak dipenuhi.", found: false },
    { idx: 2, val: 5,  msg: "Memeriksa Indeks 2. Adakah 5 == 18? <span class='text-red-400'>Bukan!</span> Teruskan gelung carian.", found: false },
    { idx: 3, val: 18, msg: "🎉 <span class='text-emerald-400'>JUMPA!</span> Pada Indeks 3, nilai 18 padan tepat dengan kunci sasaran T!", found: true }
];

dataSemakan.forEach((item) => {
    masterTL.to(pointer, { 
        left: () => boxes[item.idx].offsetLeft, 
        width: () => boxes[item.idx].offsetWidth,
        duration: 1
    })
    .call(() => {
        clearHighlights();
        document.getElementById('curr-i').textContent = item.idx;
        
        // Kotak memori diaktifkan
        boxes[item.idx].style.borderColor = item.found ? '#10b981' : '#ef4444';
        boxes[item.idx].style.backgroundColor = item.found ? 'rgba(6,78,59,0.5)' : 'rgba(127,29,29,0.4)';
        
        // Kemas kini komponen teks log
        logText.innerHTML = item.msg;

        // Serentak aktifkan kod & carta alir mengikut keputusan carian
        highlightCode('p-loop');
        highlightCode('p-jika');
        highlightFlow('flow-check-loop', '#3b82f6');
        highlightFlow('flow-check-match', item.found ? '#10b981' : '#ef4444');

        if (item.found) {
            highlightCode('p-papar-ya');
            highlightCode('p-tamat-ya');
            highlightFlow('flow-papar', '#10b981', 'rgba(6,78,59,0.3)');
            
            // Set laluan anak panah bercahaya ke arah penamat "YA"
            dynamicFlow.setAttribute('d', 'M 120 180 L 120 205 M 120 235 L 120 260');
            dynamicFlow.classList.remove('hidden');
        } else {
            highlightCode('p-tidak');
            highlightCode('p-kira');
            highlightFlow('flow-inc', '#f59e0b');
            
            // Set laluan maklum balas "TIDAK" (Loop Back)
            dynamicFlow.setAttribute('d', 'M 160 160 L 195 160 L 195 205');
            dynamicFlow.classList.remove('hidden');
        }
    })
    .to({}, { duration: 1.5 }); // Jeda masa kekosongan roda skrol bagi setiap indeks
});

// LANGKAH AKHIR: TAMAT SYSTEM
masterTL.call(() => {
    clearHighlights();
    highlightCode('p-tamat');
    highlightFlow('flow-tamat', '#10b981', '#0f172a');
    logText.innerHTML = "Program selesai dilaksanakan sepenuhnya.";
});