gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. THREE.JS CONTEXT BACKGROUND
// ==========================================
const canvas = document.querySelector('#canvas-3d');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
const material = new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true });
const cubes = new THREE.Group();
for(let i=0; i<15; i++){
    const m = new THREE.Mesh(geometry, material);
    m.position.set((Math.random()-0.5)*10, (Math.random()-0.5)*10, (Math.random()-0.5)*10);
    cubes.add(m);
}
scene.add(cubes);
function anim(){ cubes.rotation.y+=0.003; renderer.render(scene, camera); requestAnimationFrame(anim); }
anim();

// ==========================================
// 2. GSAP INTERACTIVE DISPATCHER
// ==========================================
const boxes = document.querySelectorAll('.sim-box');
const logText = document.querySelector('#live-log');
const pointer = document.querySelector('#search-pointer');
const dynamicFlow = document.querySelector('#dynamic-flow');

function syncPointer() {
    if(boxes.length > 0) {
        pointer.style.width = `${boxes[0].offsetWidth}px`;
        pointer.style.left = `${boxes[0].offsetLeft}px`;
    }
}
window.addEventListener('load', syncPointer);
window.addEventListener('resize', syncPointer);

function resetState() {
    document.querySelectorAll('.code-line').forEach(el => el.className = 'code-line pl-2');
    document.getElementById('line-711').className = 'code-line pl-6';
    document.getElementById('line-712').className = 'code-line pl-6';
    document.getElementById('line-721').className = 'code-line pl-6';
    
    document.querySelectorAll('rect, polygon').forEach(el => {
        el.setAttribute('fill', '#1e293b'); el.setAttribute('stroke', '#475569');
    });
    dynamicFlow.classList.add('hidden');
}

function activateStep(codeId, flowId, strokeColor = '#eab308') {
    const cEl = document.getElementById(codeId);
    if(cEl) cEl.classList.add('code-active');
    const fEl = document.getElementById(flowId);
    if(fEl) { fEl.setAttribute('stroke', strokeColor); fEl.setAttribute('fill', '#1e293b'); }
}

const masterTL = gsap.timeline({
    scrollTrigger: {
        trigger: '#simulation-section',
        start: 'top top',
        end: '+=2800',
        scrub: 0.4,
        pin: true,
        invalidateOnRefresh: true
    }
});

// INITIAL SETUP (Langkah 1-6)
masterTL.call(() => {
    resetState();
    activateStep('line-1', 'f-mula');
    activateStep('line-2', 'f-setl');
    activateStep('line-3', 'f-isytihar');
    activateStep('line-4', 'f-setni');
    activateStep('line-5', 'f-setni');
    activateStep('line-6', 'f-input');
    logText.innerHTML = "<strong>Sistem Bermula:</strong> Pemboleh ubah diisytiharkan. Senarai data disimpan dan pemutar indeks diset awal ke <span class='text-yellow-400 font-bold'>i = 0</span>.";
}).to({}, {duration: 1});

// PROSES PERULANGAN GELUNG (Langkah 7)
const langkahCarian = [
    { i: 0, val: 10, match: false, log: "<strong>Indeks i=0:</strong> Elemen L₀ = 10 diperiksa. Adakah 10 == 18? <strong>Tidak</strong>. Indeks ditambah (i = i + 1)." },
    { i: 1, val: 82, match: false, log: "<strong>Indeks i=1:</strong> Elemen L₁ = 82 diperiksa. Adakah 82 == 18? <strong>Tidak</strong>. Indeks beralih." },
    { i: 2, val: 5,  match: false, log: "<strong>Indeks i=2:</strong> Elemen L₂ = 5 diperiksa. Adakah 5 == 18? <strong>Bukan</strong>. Teruskan gelung." },
    { i: 3, val: 18, match: true,  log: "🎉 <strong>Indeks i=3:</strong> Nilai L₃ = 18 ditemui tepat dengan nilai T! Syarat dipenuhi. Langkau ke tamat." }
];

langkahCarian.forEach((step) => {
    masterTL.to(pointer, {
        left: () => boxes[step.i].offsetLeft,
        width: () => boxes[step.i].offsetWidth,
        duration: 1
    })
    .call(() => {
        resetState();
        boxes.forEach((b, idx) => {
            b.style.borderColor = (idx === step.i) ? (step.match ? '#10b981' : '#ef4444') : '#1e293b';
        });

        logText.innerHTML = step.log;
        activateStep('line-7', 'f-test-loop'); // i < n?
        
        if(!step.match) {
            // Laluan Salah (i = i + 1)
            activateStep('line-721', 'f-test-match');
            activateStep('line-721', 'f-inc');
            dynamicFlow.setAttribute('d', 'M 155 245 L 185 245 L 185 270 M 185 290 L 185 315 L 215 315 L 215 172 L 120 172');
            dynamicFlow.classList.remove('hidden');
        } else {
            // Laluan Betul (Jumpa) - Mengikut Ketinggian SVG Baru (335 paksi-Y)
            activateStep('line-711', 'f-test-match', '#10b981');
            activateStep('line-712', 'f-papar-ya', '#10b981');
            dynamicFlow.setAttribute('d', 'M 120 210 L 120 230 M 120 260 L 120 335 M 120 355 L 120 460');
            dynamicFlow.classList.remove('hidden');
        }
    })
    .to({}, {duration: 1.5});
});

// LANGKAH PENGAKHIRAN (Langkah 9)
masterTL.call(() => {
    resetState();
    activateStep('line-9', 'f-tamat', '#10b981');
    logText.innerHTML = "<strong>Selesai:</strong> Algoritma berjaya ditamatkan (Langkah 9).";
}).to({}, {duration: 0.5});