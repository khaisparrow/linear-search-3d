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

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 2. GSAP SCROLL-DRIVEN SIMULATION
// ==========================================
const boxes   = document.querySelectorAll('.sim-box');
const logText = document.querySelector('#live-log');
const pointer = document.querySelector('#search-pointer');

function syncPointer() {
    if (boxes.length > 0) {
        pointer.style.width = `${boxes[0].offsetWidth}px`;
        pointer.style.left  = `${boxes[0].offsetLeft}px`;
    }
}
window.addEventListener('load',   syncPointer);
window.addEventListener('resize', syncPointer);

// ---- Highlight helpers ----
function resetAll() {
    document.querySelectorAll('.code-line').forEach(el => {
        el.classList.remove('code-active');
    });
    document.querySelectorAll('#flowchart-svg [data-fid]').forEach(el => {
        el.setAttribute('stroke', '#475569');
        if (el.tagName !== 'line' && el.tagName !== 'path' && el.tagName !== 'polyline') {
            el.setAttribute('fill', '#1e293b');
        }
    });
}

function hi(codeId, flowId, color) {
    color = color || '#eab308';
    const c = document.getElementById(codeId);
    if (c) c.classList.add('code-active');
    const f = document.getElementById(flowId);
    if (f) {
        f.setAttribute('stroke', color);
        if (f.tagName !== 'line' && f.tagName !== 'path' && f.tagName !== 'polyline') {
            f.setAttribute('fill', color === '#10b981' ? 'rgba(16,185,129,0.15)' : 'rgba(234,179,8,0.15)');
        }
    }
}

// ==========================================
// 3. MASTER TIMELINE
// ==========================================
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

// --- Step 0: Initialise ---
masterTL.call(() => {
    resetAll();
    hi('line-1',  'f-mula');
    hi('line-2',  'f-setl');
    hi('line-3',  'f-isytihar');
    hi('line-4',  'f-setni');
    hi('line-5',  'f-setni');
    hi('line-6',  'f-input');
    logText.innerHTML = "<strong>Sistem Bermula:</strong> Pemboleh ubah diisytiharkan. Senarai disimpan, <span class='text-yellow-400'>i = 0</span>, n = 5.";
}).to({}, { duration: 1 });

// --- Loop steps ---
const steps = [
    { i:0, val:10, match:false, log:"<strong>i=0:</strong> L₀=10, adakah 10==18? <strong class='text-red-400'>Tidak.</strong> i = i + 1 → i = 1" },
    { i:1, val:82, match:false, log:"<strong>i=1:</strong> L₁=82, adakah 82==18? <strong class='text-red-400'>Tidak.</strong> i = i + 1 → i = 2" },
    { i:2, val:5,  match:false, log:"<strong>i=2:</strong> L₂=5,  adakah 5==18?  <strong class='text-red-400'>Tidak.</strong> i = i + 1 → i = 3" },
    { i:3, val:18, match:true,  log:"🎉 <strong>i=3:</strong> L₃=18, adakah 18==18? <strong class='text-emerald-400'>Ya!</strong> Item ditemui → Papar 'Item ada dalam senarai'" }
];

steps.forEach(step => {
    masterTL
        .to(pointer, {
            left:     () => boxes[step.i].offsetLeft,
            width:    () => boxes[step.i].offsetWidth,
            duration: 1
        })
        .call(() => {
            resetAll();
            boxes.forEach((b, idx) => {
                b.style.borderColor = (idx === step.i)
                    ? (step.match ? '#10b981' : '#ef4444')
                    : '#334155';
                b.style.background = (idx === step.i)
                    ? (step.match ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.1)')
                    : '';
            });
            logText.innerHTML = step.log;

            hi('line-7', 'f-loop-diamond'); // i < n?

            if (!step.match) {
                hi('line-721', 'f-match-diamond');
                hi('line-721', 'f-inc');
            } else {
                hi('line-711', 'f-match-diamond', '#10b981');
                hi('line-712', 'f-papar-ya',      '#10b981');
            }
        })
        .to({}, { duration: 1.5 });
});

// --- Final step ---
masterTL.call(() => {
    resetAll();
    hi('line-9', 'f-tamat', '#10b981');
    logText.innerHTML = "<strong class='text-emerald-400'>Selesai:</strong> Algoritma berjaya ditamatkan (Langkah 9 — Tamat).";
}).to({}, { duration: 0.5 });