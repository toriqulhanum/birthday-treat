// ==========================================
// 1. PENGATURAN WAKTU & DATA
// ==========================================
const targetDate = new Date(2026, 6, 21, 0, 0, 0).getTime();
const letterContent = "Selamat ulang tahun yaa bebeb! Hari ini hari yang spesial banget karena hari ini adalah hari lahir orang yang paling berarti di hidupku.\n\nTerima kasih udah selalu ada di hidupku. Tetap jadi pribadi yang baik, dan hebat seperti sekarang ya. \n\nSemoga semua impian kamu tercapai dan selalu bahagia. Semoga kita bisa terus bersama dan saling mendukung satu sama lain. Selamat bertambah usia bebeb! 🎉🎂🎁\n\nLove, \nHanum";
const phrases = ["Happy Birthday, my love 🤍", "With All My Love ✨", "Always & Forever 🤍"];

let i = 0;
let phraseIndex = 0;
let typingTimeout;
let musicStarted = false;

// ==========================================
// 2. LOGIKA HITUNG MUNDUR
// ==========================================
const countdownInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance >= 0) {
        document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
        document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
    } else {
        clearInterval(countdownInterval);
        document.querySelectorAll(".time-box span").forEach(el => el.innerText = "00");
        if (document.getElementById("waiting-text")) document.getElementById("waiting-text").style.display = "none";
        const btn = document.getElementById("open-gift-btn");
        btn.innerText = "🎁 BUKA KADO 🎁";
        btn.removeAttribute("disabled");
        btn.style.cssText = "cursor: pointer; opacity: 1;";
    }
}, 1000);

// ==========================================
// 3. EFEK MENGETIK
// ==========================================
function typeWriter() {
    const textElement = document.getElementById("typing-text");
    if (i < letterContent.length) {
        textElement.innerHTML += letterContent.charAt(i) === '\n' ? "<br>" : letterContent.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    } else {
        textElement.style.borderRight = "none";
        document.getElementById("btn-to-gallery").classList.remove("hidden");
    }
}

// Deklarasikan variabel global untuk mengontrol timeout
let phraseTimeout;

function typeWriterPhrase() {
    const textEl = document.getElementById('phrase-typing');
    const fullText = phrases[phraseIndex];
    let charIdx = 0;
    
    // BERSIHKAN KETIKAN SEBELUMNYA: Ini mencegah teks rusak/tumpang tindih saat di-replay
    clearTimeout(phraseTimeout);
    textEl.innerHTML = "";

    function typeChar() {
        if (charIdx < fullText.length) {
            textEl.innerHTML += fullText.charAt(charIdx);
            charIdx++;
            // Simpan proses ke dalam phraseTimeout
            phraseTimeout = setTimeout(typeChar, 100);
        } else {
            // Jeda 3 detik sebelum teks berganti
            phraseTimeout = setTimeout(() => {
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeWriterPhrase(); // Ulangi fungsi untuk kalimat berikutnya
            }, 3000);
        }
    }
    typeChar();
}

// ==========================================
// 4. AUDIO & NAVIGASI
// ==========================================
const bgMusic = document.getElementById('bg-music');
const myVideo = document.getElementById('my-video');

myVideo.addEventListener('play', () => bgMusic.pause());

document.getElementById('open-gift-btn').addEventListener('click', () => {
    switchSection('hero', 'section-gift');
    if (!musicStarted) {
        bgMusic.volume = 0.5;
        bgMusic.play();
        musicStarted = true;
        document.getElementById('music-status').classList.remove('hidden');
    }
});

document.getElementById('tap-gift').addEventListener('click', () => switchSection('section-gift', 'section-cover'));

document.querySelectorAll('.next-btn').forEach(button => {
    button.addEventListener('click', function() {
        const targetId = this.getAttribute('data-next');
        if (!targetId) return;

        // Cari seksi yang saat ini aktif untuk disembunyikan
        const currentSection = this.closest('section');
        switchSection(currentSection.id, targetId);

        if (targetId === 'section-letter') {
            document.getElementById("typing-text").innerHTML = "";
            i = 0;
            setTimeout(typeWriter, 500);
        }
        if (targetId === 'section-wishes') {
            myVideo.pause();
            bgMusic.play();
            typeWriterPhrase();
        }
    });
});

// REVISI 1: Replay tanpa reload supaya musik tetap lanjut
document.getElementById('btn-replay').addEventListener('click', () => {
    // Hentikan fungsi mengetik di latar belakang
    clearTimeout(phraseTimeout); 
    document.getElementById('phrase-typing').innerHTML = ""; 
    
    // Sembunyikan sesi wishes, kembali ke hero
    switchSection('section-wishes', 'hero');
});

function switchSection(fromId, toId) {
    document.getElementById(fromId).classList.add('hidden');
    const toEl = document.getElementById(toId);
    toEl.classList.remove('hidden');
    toEl.style.animation = 'none';
    toEl.offsetHeight;
    toEl.style.animation = null;
}

// ==========================================
// 5. BACKGROUND ANIMATIONS
// ==========================================
function initBackground() {
    const container = document.getElementById('stars-container');
    for (let i = 0; i < 100; i++) {
        let star = document.createElement('div');
        star.classList.add('star');
        star.style.left = `${Math.random() * window.innerWidth}px`;
        star.style.top = `${Math.random() * window.innerHeight}px`;
        let size = Math.random() * 2.5;
        star.style.width = star.style.height = `${size}px`;
        star.style.animationDuration = `${Math.random() * 3 + 2}s`;
        container.appendChild(star);
    }
}
initBackground();

setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerText = '🤍';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = `${Math.random() * 20 + 10}px`;
    const duration = Math.random() * 4 + 4;
    heart.style.animationDuration = `${duration}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
}, 300);