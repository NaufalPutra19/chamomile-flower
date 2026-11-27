// Fungsi dipanggil saat tombol "Buka Sekarang" diklik
function startGarden() {
    // 1. Hilangkan Overlay
    const overlay = document.getElementById('overlay');
    overlay.classList.add('hidden');

    // 2. Putar Musik
    const audio = document.getElementById('bg-music');
    audio.play().catch(error => {
        console.log("Autoplay dicegah browser, perlu interaksi user.", error);
    });

    // 3. Tampilkan Teks Utama
    const content = document.getElementById('main-content');
    content.style.opacity = '1';

    // 4. Hitung batas tinggi bunga agar tidak menutupi teks, lalu tumbuhkan bunga
    updateGardenBounds();
    plantFlowers();
}

function updateGardenBounds() {
    const garden = document.getElementById('garden');
    const content = document.getElementById('main-content');
    if (!garden || !content) return;

    const gardenHeight = garden.clientHeight || window.innerHeight;
    const contentBottom = content.getBoundingClientRect().bottom;
    const isMobile = window.innerWidth <= 600;
    // Ruang ekstra untuk kepala bunga (~30px) + jarak aman dari teks
    const headAndGapBuffer = isMobile ? 48 : 56;
    const availableBelowText = gardenHeight - contentBottom - headAndGapBuffer;

    const defaultMaxStem = gardenHeight * 0.56;
    const maxStem = Math.max(80, Math.min(defaultMaxStem, availableBelowText));

    garden.style.setProperty('--max-stem', `${maxStem}px`);
}

window.addEventListener('resize', updateGardenBounds);
window.addEventListener('orientationchange', () => {
    setTimeout(updateGardenBounds, 150);
});

function plantFlowers() {
    const garden = document.getElementById('garden');
    garden.innerHTML = '';

    // Sesuaikan jumlah bunga untuk layar HP agar tetap rimbun tapi ringan & proporsional
    const flowerCount = window.innerWidth <= 600 ? 55 : 80;

    for (let i = 0; i < flowerCount; i++) {
        createFlower(garden);
    }
}

function createFlower(garden) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('flower-wrapper');

    // POSISI ACAK (Responsive)
    // Menggunakan % agar menyesuaikan lebar layar HP/Laptop
    const leftPos = Math.random() * 94 + 3; // 3% sampai 97%
    wrapper.style.left = `${leftPos}%`;

    // UKURAN ACAK (Perspektif)
    // Bunga yang lebih kecil (jauh) dan besar (dekat)
    const isMobile = window.innerWidth <= 600;
    const minScale = isMobile ? 0.55 : 0.65;
    const maxScale = isMobile ? 0.9 : 1.0;
    const scale = Math.random() * (maxScale - minScale) + minScale;
    wrapper.style.setProperty('--scale', scale.toFixed(2));
    wrapper.style.transform = `scale(${scale})`;

    // Z-INDEX: Yang besar (dekat) harus di atas yang kecil (jauh)
    wrapper.style.zIndex = Math.floor(scale * 100);

    // RASIO TINGGI TANGKAI (Acak terhadap --max-stem)
    // Bunga bervariasi dari 48% hingga 100% dari batas tinggi aman di bawah teks
    const heightRatio = Math.random() * 0.52 + 0.48;

    /* --- MEMBUAT ELEMEN --- */

    // 1. Tangkai
    const stem = document.createElement('div');
    stem.classList.add('stem');
    stem.style.setProperty('--ratio', heightRatio.toFixed(3));
    
    // Delay Tumbuh (Biar gantian, 0 sampai 4 detik)
    const growDelay = Math.random() * 4;
    stem.style.animationDelay = `${growDelay}s`;

    // 2. Daun
    const leafLeft = document.createElement('div');
    leafLeft.classList.add('leaf');
    leafLeft.style.left = '-20px';
    leafLeft.style.top = '40%';
    leafLeft.style.transform = 'rotate(-20deg)';
    leafLeft.style.animationDelay = `${growDelay + 1}s`; // Muncul setelah tangkai agak tinggi

    const leafRight = document.createElement('div');
    leafRight.classList.add('leaf');
    leafRight.style.right = '-20px';
    leafRight.style.top = '60%';
    leafRight.style.transform = 'rotate(20deg) scaleX(-1)';
    leafRight.style.animationDelay = `${growDelay + 1.2}s`;

    stem.appendChild(leafLeft);
    stem.appendChild(leafRight);

    // 3. Kepala Bunga
    const head = document.createElement('div');
    head.classList.add('flower-head');
    head.style.animationDelay = `${growDelay + 1.8}s`; // Mekar paling akhir

    const center = document.createElement('div');
    center.classList.add('center');
    head.appendChild(center);

    // Buat 12 Kelopak
    for (let j = 0; j < 12; j++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.transform = `rotate(${j * 30}deg) translateY(-8px)`; 
        head.appendChild(petal);
    }

    stem.appendChild(head);
    wrapper.appendChild(stem);
    garden.appendChild(wrapper);

    // Trigger Animasi dengan class 'grow'
    // Kita pakai setTimeout sedikit biar browser siap render dulu
    setTimeout(() => {
        wrapper.classList.add('grow');
    }, 100);

    // Efek Angin (Goyang)
    // Delay angin beda-beda biar ga gerak bareng kayak robot
    const swayDelay = Math.random() * 5;
    const swayDuration = 3 + Math.random() * 3; // 3-6 detik
    wrapper.style.animation = `sway ${swayDuration}s ease-in-out ${swayDelay}s infinite alternate`;
}