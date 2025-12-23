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

    // 4. Mulai Tumbuhkan Bunga
    plantFlowers();
}

function plantFlowers() {
    const garden = document.getElementById('garden');
    
    // JUMLAH BUNGA: Naikkan jadi 80 biar rimbun banget!
    // Kalau HP kentang agak lag, turunin jadi 50.
    const flowerCount = 80; 

    for (let i = 0; i < flowerCount; i++) {
        createFlower(garden);
    }
}

function createFlower(garden) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('flower-wrapper');

    // POSISI ACAK (Responsive)
    // Menggunakan % agar menyesuaikan lebar layar HP/Laptop
    const leftPos = Math.random() * 98 + 1; // 1% sampai 99%
    wrapper.style.left = `${leftPos}%`;

    // UKURAN ACAK (Perspektif)
    // Bunga yang lebih kecil (jauh) dan besar (dekat)
    const scale = Math.random() * 0.6 + 0.4; // 0.4x sampai 1.0x
    wrapper.style.transform = `scale(${scale})`;
    
    // Z-INDEX: Yang besar (dekat) harus di atas yang kecil (jauh)
    wrapper.style.zIndex = Math.floor(scale * 100); 

    // TINGGI TANGKAI (Acak)
    // Bunga dekat (skala besar) harusnya lebih tinggi visualnya
    // Kita kasih variasi 30vh sampai 60vh
    const height = Math.random() * 30 + 30; 

    /* --- MEMBUAT ELEMEN --- */
    
    // 1. Tangkai
    const stem = document.createElement('div');
    stem.classList.add('stem');
    stem.style.setProperty('--h', `${height}vh`); 
    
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