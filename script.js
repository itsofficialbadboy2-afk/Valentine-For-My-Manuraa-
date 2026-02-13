const audio = document.getElementById('myAudio');
const playBtn = document.getElementById('playBtn');
const progressBar = document.getElementById('progressBar');
const progressContainer = document.querySelector('.progress-container');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');

let isRevealed = false; 
let isDragging = false; 

function slideTape() {
    const cassette = document.getElementById('main-cassette');
    const playBtnDeck = document.getElementById('deck-play-btn');
    const loadBtn = document.getElementById('load-btn');
    const instruction = document.getElementById('instruction-text');
    const statusLight = document.getElementById('status-light');

    cassette.classList.add('inserted');
    loadBtn.disabled = true;
    loadBtn.style.opacity = '0.5';

    setTimeout(() => {
        cassette.classList.add('reels-spinning');
        playBtnDeck.disabled = false;
        playBtnDeck.classList.add('active');
        statusLight.style.background = '#00ff00';
        statusLight.style.boxShadow = '0 0 8px #00ff00';
        instruction.innerText = "Step 2: Press START to open gift";
    }, 700);
}

function flipToStage2() {
    const s1 = document.getElementById('stage1');
    const s2 = document.getElementById('stage2');
    s1.classList.add('flip-out');
    
    setTimeout(() => {
        s1.classList.add('hidden');
        s2.classList.remove('hidden');
        s2.classList.add('stage2-init');
        
        setTimeout(() => {
            s2.classList.remove('stage2-init');
            s2.classList.add('flip-in');
            setInterval(createHeart, 600);
        }, 50);
    }, 400);
}

playBtn.addEventListener('click', () => {
    if (!isRevealed) revealSong();
    if (audio.paused) {
        audio.play();
        playBtn.innerText = '⏸';
    } else {
        audio.pause();
        playBtn.innerText = '▶';
    }
});

function revealSong() {
    document.getElementById('albumArt').classList.remove('mystery');
    document.getElementById('mysteryOverlay').style.display = 'none';
    document.getElementById('songName').innerText = "Tere Nainon Mein";
    document.getElementById('artistName').innerText = "The Bilz & Kashif";
    document.getElementById('extraControls').classList.add('revealed');
    isRevealed = true;
}

// SMOOTH SCRUBBING LOGIC
function scrub(e) {
    const rect = progressContainer.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const width = rect.width;
    const percent = Math.min(Math.max(x / width, 0), 1);
    
    if (audio.duration) {
        audio.currentTime = percent * audio.duration;
        progressBar.style.width = (percent * 100) + '%';
    }
}

progressContainer.addEventListener('mousedown', (e) => { isDragging = true; scrub(e); });
window.addEventListener('mousemove', (e) => { if (isDragging) scrub(e); });
window.addEventListener('mouseup', () => { isDragging = false; });

progressContainer.addEventListener('touchstart', (e) => { isDragging = true; scrub(e); });
window.addEventListener('touchmove', (e) => { if (isDragging) scrub(e); });
window.addEventListener('touchend', () => { isDragging = false; });

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = ['🎀', '🧡', '✨', '💖'][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's'; 
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

audio.addEventListener('timeupdate', () => {
    if (!isDragging) {
        const pct = (audio.currentTime / audio.duration) * 100;
        progressBar.style.width = pct + '%';
        currentTimeEl.innerText = formatTime(audio.currentTime);
        if(audio.duration) durationEl.innerText = formatTime(audio.duration);
    }
});

function formatTime(t) {
    const m = Math.floor(t / 60); const s = Math.floor(t % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function toggleLyrics() { document.getElementById('lyricsPanel').classList.toggle('open'); }
function showSurprise() { document.getElementById('surpriseModal').classList.remove('hidden'); }
function closeSurprise() { document.getElementById('surpriseModal').classList.add('hidden'); }