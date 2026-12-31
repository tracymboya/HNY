const welcomeScreen = document.getElementById("welcomeScreen");
const mainExperience = document.getElementById("mainExperience");
const celebrationScreen = document.getElementById("celebrationScreen");

const openButton = document.getElementById("openButton");
const celebrateButton = document.getElementById("celebrateButton");
const letterButton = document.getElementById("letterButton");
const specialButton = document.getElementById("specialButton");
const celebrationSpecialButton = document.getElementById("celebrationSpecialButton");
const backButton = document.getElementById("backButton");
const moreButton = document.getElementById("moreButton");

const musicPlayer = document.getElementById("musicPlayer");
const musicToggle = document.getElementById("musicToggle");
const switchMusic = document.getElementById("switchMusic");
const musicName = document.getElementById("musicName");

const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");
const letterDone = document.getElementById("letterDone");


// ==========================================
// AUDIO ELEMENTS
// ==========================================

const fingerAudio = document.getElementById("fingerAudio");
const pumAudio = document.getElementById("pumAudio");
const heavenAudio = document.getElementById("heavenAudio");
const letterAudio = document.getElementById("letterAudio");
const happyAudio = document.getElementById("happyAudio");

const allAudio = [
    fingerAudio,
    pumAudio,
    heavenAudio,
    letterAudio,
    happyAudio
].filter(Boolean);


// ==========================================
// COUNTDOWN
// ==========================================

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const midnightMessage = document.getElementById("midnightMessage");

const NEW_YEAR = new Date("2027-01-01T00:00:00+03:00");

let midnightTriggered = false;
let selectedMusic = "finger";
let musicIsPlaying = false;
let letterIsOpen = false;


// ==========================================
// FIREWORK VARIABLES
// ==========================================

let celebrationActive = false;
let fireworks = [];
let fireworksTimers = [];
let automaticFireworks = null;

let stars = [];


// ==========================================
// CANVAS
// ==========================================

const starsCanvas = document.getElementById("stars");
const fireworksCanvas = document.getElementById("fireworks");

const starsContext = starsCanvas.getContext("2d");
const fireworksContext = fireworksCanvas.getContext("2d");


// ==========================================
// AUDIO ENGINE
// ==========================================

let audioContext = null;
let masterGain = null;
let compressor = null;

function getAudioContext() {

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            return null;
        }

        audioContext = new AudioContextClass();

        compressor = audioContext.createDynamicsCompressor();

        compressor.threshold.value = -20;
        compressor.knee.value = 18;
        compressor.ratio.value = 4;
        compressor.attack.value = 0.008;
        compressor.release.value = 0.3;

        masterGain = audioContext.createGain();
        masterGain.gain.value = 0.75;

        compressor.connect(masterGain);
        masterGain.connect(audioContext.destination);
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    return audioContext;
}


// ==========================================
// STOP ALL AUDIO
// ==========================================

function stopAllAudio() {

    allAudio.forEach(audio => {

        audio.pause();
        audio.currentTime = 0;

    });

    happyAudio.onended = null;

    musicIsPlaying = false;

    updateMusicButton();
}


// ==========================================
// MUSIC BUTTON
// ==========================================

function updateMusicButton() {

    if (musicToggle) {
        musicToggle.textContent = musicIsPlaying ? "Ⅱ" : "▶";
    }

}


// ==========================================
// SELECT COUNTDOWN MUSIC
// ==========================================

function getSelectedAudio() {

    if (selectedMusic === "finger") {
        return fingerAudio;
    }

    if (selectedMusic === "pum") {
        return pumAudio;
    }

    return heavenAudio;
}


// ==========================================
// START COUNTDOWN MUSIC
// ==========================================

function startCountdownMusic() {

    stopAllAudio();

    const currentAudio = getSelectedAudio();

    if (!currentAudio) return;

    if (selectedMusic === "finger") {
        musicName.textContent = "Our Song — 01";
    }

    else if (selectedMusic === "pum") {
        musicName.textContent = "Our Song — 02";
    }

    else {
        musicName.textContent = "Our Song — 03";
    }

    currentAudio.volume = 0.65;

    currentAudio.play().then(() => {

        musicIsPlaying = true;
        updateMusicButton();

    }).catch(error => {

        console.log("Countdown music could not play:", error);

    });

}


// ==========================================
// MUSIC CONTROLS
// ==========================================

musicToggle.addEventListener("click", () => {

    const currentAudio = getSelectedAudio();

    if (!currentAudio) return;

    if (musicIsPlaying) {

        currentAudio.pause();
        musicIsPlaying = false;

    }

    else {

        currentAudio.play().then(() => {

            musicIsPlaying = true;
            updateMusicButton();

        }).catch(error => {

            console.log("Could not play music:", error);

        });

    }

    updateMusicButton();

});


switchMusic.addEventListener("click", () => {

    if (selectedMusic === "finger") {
        selectedMusic = "pum";
    }

    else if (selectedMusic === "pum") {
        selectedMusic = "heaven";
    }

    else {
        selectedMusic = "finger";
    }

    startCountdownMusic();

});


// ==========================================
// SCREEN NAVIGATION
// ==========================================

function showCountdown() {

    stopCelebration();

    welcomeScreen.classList.remove("active");
    celebrationScreen.classList.remove("active");

    mainExperience.classList.add("active");

    musicPlayer.classList.add("visible");

    startCountdownMusic();

}


function returnToSpecial() {

    stopCelebration();
    stopAllAudio();

    letterModal.classList.remove("show");
    letterIsOpen = false;

    welcomeScreen.classList.add("active");
    mainExperience.classList.remove("active");
    celebrationScreen.classList.remove("active");

    musicPlayer.classList.remove("visible");

}


openButton.addEventListener("click", () => {

    showCountdown();

});


specialButton.addEventListener("click", returnToSpecial);

celebrationSpecialButton.addEventListener("click", returnToSpecial);


backButton.addEventListener("click", () => {

    stopCelebration();

    showCountdown();

});


// ==========================================
// LOVE LETTER
// ==========================================

function openLoveLetter() {

    if (celebrationActive) return;

    letterIsOpen = true;

    stopAllAudio();

    letterModal.classList.add("show");

    letterAudio.volume = 0.9;

    letterAudio.play().catch(error => {

        console.log("Letter audio could not play:", error);

    });

}


function closeLoveLetter() {

    if (!letterIsOpen) return;

    letterIsOpen = false;

    letterModal.classList.remove("show");

    stopAllAudio();

    startCountdownMusic();

}


letterButton.addEventListener("click", openLoveLetter);

closeLetter.addEventListener("click", closeLoveLetter);

letterDone.addEventListener("click", closeLoveLetter);


letterModal.addEventListener("click", event => {

    if (event.target === letterModal) {
        closeLoveLetter();
    }

});


// ==========================================
// LIVE COUNTDOWN
// ==========================================

function updateCountdown() {

    const now = new Date();

    const difference = NEW_YEAR - now;

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        midnightMessage.textContent =
            "The new year is finally here. Happy New Year!";

        if (!midnightTriggered) {

            midnightTriggered = true;

            if (!celebrationScreen.classList.contains("active")) {
                startCelebration();
            }

        }

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

}


setInterval(updateCountdown, 1000);

updateCountdown();


// ==========================================
// REALISTIC FIREWORK SOUND SYSTEM
// ==========================================

// Uses layered booms, filtered rumble and
// short natural noise crackles.
// No separate fireworks MP3 is required.

function createNoiseBuffer(duration) {

    const context = getAudioContext();

    const length = Math.floor(context.sampleRate * duration);

    const buffer = context.createBuffer(
        1,
        length,
        context.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {

        data[i] = Math.random() * 2 - 1;

    }

    return buffer;

}


// ==========================================
// ONE FIREWORK EXPLOSION
// ==========================================

function fireworkSound() {

    if (!celebrationActive) return;

    const context = getAudioContext();

    if (!context || !masterGain) return;

    const now = context.currentTime;


    // --------------------------------------
    // DEEP LOW EXPLOSION
    // --------------------------------------

    const boom = context.createOscillator();

    const boomGain = context.createGain();

    boom.type = "sine";

    boom.frequency.setValueAtTime(
        75 + Math.random() * 25,
        now
    );

    boom.frequency.exponentialRampToValueAtTime(
        28,
        now + 1.5
    );

    boomGain.gain.setValueAtTime(0.0001, now);

    boomGain.gain.linearRampToValueAtTime(
        0.8,
        now + 0.025
    );

    boomGain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 1.7
    );

    boom.connect(boomGain);
    boomGain.connect(compressor);

    boom.start(now);
    boom.stop(now + 1.75);


    // --------------------------------------
    // LOW-FREQUENCY EXPLOSION RUMBLE
    // --------------------------------------

    const rumble = context.createBufferSource();

    rumble.buffer = createNoiseBuffer(2.0);

    const rumbleFilter = context.createBiquadFilter();

    rumbleFilter.type = "lowpass";

    rumbleFilter.frequency.setValueAtTime(500, now);

    rumbleFilter.frequency.exponentialRampToValueAtTime(
        110,
        now + 1.8
    );

    const rumbleGain = context.createGain();

    rumbleGain.gain.setValueAtTime(0.0001, now);

    rumbleGain.gain.linearRampToValueAtTime(
        0.5,
        now + 0.035
    );

    rumbleGain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 1.9
    );

    rumble.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(compressor);

    rumble.start(now);
    rumble.stop(now + 2.0);


    // --------------------------------------
    // EXPLOSION SNAP
    // --------------------------------------

    const snap = context.createBufferSource();

    snap.buffer = createNoiseBuffer(0.18);

    const snapFilter = context.createBiquadFilter();

    snapFilter.type = "highpass";
    snapFilter.frequency.value = 900;

    const snapGain = context.createGain();

    snapGain.gain.setValueAtTime(0.0001, now);

    snapGain.gain.linearRampToValueAtTime(
        0.35,
        now + 0.008
    );

    snapGain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.17
    );

    snap.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(compressor);

    snap.start(now);
    snap.stop(now + 0.18);


    // --------------------------------------
    // NATURAL CRACKLING
    // --------------------------------------

    // Random small bursts instead of artificial
    // continuous oscillator tones.

    const crackleCount = 24 + Math.floor(Math.random() * 20);

    for (let i = 0; i < crackleCount; i++) {

        const delay = 0.08 + Math.random() * 1.65;

        const time = now + delay;

        const duration = 0.025 + Math.random() * 0.055;

        const crackle = context.createBufferSource();

        crackle.buffer = createNoiseBuffer(duration);

        const filter = context.createBiquadFilter();

        filter.type = "bandpass";

        filter.frequency.value =
            1800 + Math.random() * 4200;

        filter.Q.value = 0.7 + Math.random() * 1.5;

        const gain = context.createGain();

        const volume = 0.035 + Math.random() * 0.09;

        gain.gain.setValueAtTime(0.0001, time);

        gain.gain.linearRampToValueAtTime(
            volume,
            time + 0.006
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            time + duration
        );

        crackle.connect(filter);
        filter.connect(gain);
        gain.connect(compressor);

        crackle.start(time);
        crackle.stop(time + duration);

    }

}


// ==========================================
// FIREWORK ANIMATION
// ==========================================

class Firework {

    constructor(startX, startY, targetX, targetY) {

        this.x = startX;
        this.y = startY;

        this.startX = startX;
        this.startY = startY;

        this.targetX = targetX;
        this.targetY = targetY;

        this.distance = Math.hypot(
            targetX - startX,
            targetY - startY
        );

        this.traveled = 0;

        this.speed = 5 + Math.random() * 3;

        this.angle = Math.atan2(
            targetY - startY,
            targetX - startX
        );

        this.hue = Math.random() * 360;

        this.exploded = false;

        this.trail = [];

    }


    update() {

        this.trail.push({
            x: this.x,
            y: this.y
        });

        if (this.trail.length > 8) {
            this.trail.shift();
        }

        this.x += Math.cos(this.angle) * this.speed;

        this.y += Math.sin(this.angle) * this.speed;

        this.traveled = Math.hypot(
            this.x - this.startX,
            this.y - this.startY
        );

        if (this.traveled >= this.distance) {
            this.explode();
        }

    }


    draw() {

        fireworksContext.beginPath();

        this.trail.forEach((point, index) => {

            if (index === 0) {
                fireworksContext.moveTo(point.x, point.y);
            }

            else {
                fireworksContext.lineTo(point.x, point.y);
            }

        });

        fireworksContext.lineTo(this.x, this.y);

        fireworksContext.strokeStyle =
            `hsl(${this.hue}, 100%, 75%)`;

        fireworksContext.lineWidth = 2;

        fireworksContext.stroke();

    }


    explode() {

        if (this.exploded) return;

        this.exploded = true;

        if (celebrationActive) {
            fireworkSound();
        }

        const particleCount =
            85 + Math.floor(Math.random() * 65);

        for (let i = 0; i < particleCount; i++) {

            const angle = Math.random() * Math.PI * 2;

            const speed = Math.random() * 5 + 1.5;

            fireworks.push(
                new FireworkParticle(
                    this.x,
                    this.y,
                    Math.cos(angle) * speed,
                    Math.sin(angle) * speed,
                    this.hue
                )
            );

        }

    }

}


// ==========================================
// FIREWORK PARTICLES
// ==========================================

class FireworkParticle {

    constructor(x, y, velocityX, velocityY, hue) {

        this.x = x;
        this.y = y;

        this.velocityX = velocityX;
        this.velocityY = velocityY;

        this.hue = hue + Math.random() * 25 - 12;

        this.alpha = 1;

        this.decay = Math.random() * 0.012 + 0.006;

        this.gravity = 0.035;

        this.size = Math.random() * 2.5 + 1;

    }


    update() {

        this.velocityX *= 0.985;
        this.velocityY *= 0.985;

        this.velocityY += this.gravity;

        this.x += this.velocityX;
        this.y += this.velocityY;

        this.alpha -= this.decay;

    }


    draw() {

        fireworksContext.beginPath();

        fireworksContext.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        fireworksContext.fillStyle =
            `hsla(${this.hue}, 100%, 70%, ${Math.max(0, this.alpha)})`;

        fireworksContext.shadowBlur = 14;

        fireworksContext.shadowColor =
            `hsl(${this.hue}, 100%, 65%)`;

        fireworksContext.fill();

        fireworksContext.shadowBlur = 0;

    }

}


// ==========================================
// LAUNCH FIREWORK
// ==========================================

function launchFirework() {

    if (!celebrationActive) return;

    const x = Math.random() * window.innerWidth;

    const targetX =
        70 + Math.random() * Math.max(1, window.innerWidth - 140);

    const targetY =
        60 + Math.random() * (window.innerHeight * 0.55);

    fireworks.push(
        new Firework(
            x,
            window.innerHeight + 10,
            targetX,
            targetY
        )
    );

}


// ==========================================
// NATURAL FIREWORK BURST
// ==========================================

function launchBurst() {

    if (!celebrationActive) return;

    const rocketCount = 7 + Math.floor(Math.random() * 7);

    for (let i = 0; i < rocketCount; i++) {

        const timer = setTimeout(() => {

            if (celebrationActive) {
                launchFirework();
            }

        }, i * (180 + Math.random() * 170));

        fireworksTimers.push(timer);

    }

}


// ==========================================
// CONTINUOUS FIREWORKS
// ==========================================

function scheduleRandomFireworks() {

    if (!celebrationActive) return;

    launchBurst();

    const nextDelay = 1700 + Math.random() * 1100;

    const timer = setTimeout(() => {

        if (celebrationActive) {
            scheduleRandomFireworks();
        }

    }, nextDelay);

    fireworksTimers.push(timer);

}


// ==========================================
// DRAW FIREWORKS
// ==========================================

function drawFireworks() {

    if (!celebrationActive) {

        fireworksContext.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        requestAnimationFrame(drawFireworks);

        return;

    }

    fireworksContext.fillStyle = "rgba(10, 4, 12, 0.16)";

    fireworksContext.fillRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    for (let i = fireworks.length - 1; i >= 0; i--) {

        const item = fireworks[i];

        item.update();
        item.draw();

        if (
            item instanceof Firework &&
            item.exploded
        ) {

            fireworks.splice(i, 1);

            continue;

        }

        if (
            item instanceof FireworkParticle &&
            item.alpha <= 0
        ) {

            fireworks.splice(i, 1);

        }

    }

    requestAnimationFrame(drawFireworks);

}


// ==========================================
// START CELEBRATION
// ==========================================

function startCelebration() {

    if (celebrationScreen.classList.contains("active")) {
        return;
    }

    midnightTriggered = true;

    // Show celebration screen.

    welcomeScreen.classList.remove("active");
    mainExperience.classList.remove("active");

    celebrationScreen.classList.add("active");

    musicPlayer.classList.remove("visible");


    // Stop all previous music and effects.

    stopCelebration();
    stopAllAudio();


    // Prepare sound engine.

    getAudioContext();


    // Absolutely no fireworks before happy.mp3 ends.

    celebrationActive = false;

    fireworks = [];

    fireworksContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    // Prepare Happy New Year audio.

    happyAudio.pause();

    happyAudio.currentTime = 0;

    happyAudio.volume = 1;


    // Fireworks start only after the complete
    // Happy New Year audio has finished.

    happyAudio.onended = function () {

        happyAudio.onended = null;

        if (celebrationScreen.classList.contains("active")) {
            startFireworksShow();
        }

    };


    // Play Happy New Year immediately.

    happyAudio.play().then(() => {

        console.log("Happy New Year is playing!");

    }).catch(error => {

        console.error(
            "Could not play happy.mp3. Check its filename and location:",
            error
        );

    });

}


// ==========================================
// START FIREWORKS AFTER HAPPY.MP3
// ==========================================

function startFireworksShow() {

    if (!celebrationScreen.classList.contains("active")) {
        return;
    }

    celebrationActive = true;

    fireworks = [];

    // Immediate opening fireworks.

    launchBurst();

    // Natural continuing fireworks.

    scheduleRandomFireworks();

}


// ==========================================
// STOP FIREWORKS
// ==========================================

function stopCelebration() {

    celebrationActive = false;

    if (automaticFireworks) {

        clearInterval(automaticFireworks);

        automaticFireworks = null;

    }

    fireworksTimers.forEach(timer => {

        clearTimeout(timer);

    });

    fireworksTimers = [];

    fireworks = [];

    fireworksContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

}


// ==========================================
// CELEBRATE NOW BUTTON
// ==========================================

celebrateButton.addEventListener("click", () => {

    startCelebration();

});


// ==========================================
// MORE FIREWORKS BUTTON
// ==========================================

moreButton.addEventListener("click", () => {

    if (!celebrationActive) return;

    launchBurst();

    launchBurst();

});


// ==========================================
// CANVAS RESIZE
// ==========================================

function resizeCanvases() {

    const width = window.innerWidth;

    const height = window.innerHeight;

    const ratio = window.devicePixelRatio || 1;

    starsCanvas.width = width * ratio;
    starsCanvas.height = height * ratio;

    fireworksCanvas.width = width * ratio;
    fireworksCanvas.height = height * ratio;

    starsContext.setTransform(
        ratio, 0, 0, ratio, 0, 0
    );

    fireworksContext.setTransform(
        ratio, 0, 0, ratio, 0, 0
    );

    createStars();

    fireworksContext.clearRect(
        0,
        0,
        width,
        height
    );

}


window.addEventListener("resize", resizeCanvases);


// ==========================================
// STARS
// ==========================================

function createStars() {

    stars = [];

    const totalStars = Math.min(
        130,
        Math.floor(window.innerWidth / 8)
    );

    for (let i = 0; i < totalStars; i++) {

        stars.push({

            x: Math.random() * window.innerWidth,

            y: Math.random() * window.innerHeight,

            radius: Math.random() * 1.5 + 0.3,

            alpha: Math.random(),

            speed: Math.random() * 0.015 + 0.003

        });

    }

}


function drawStars() {

    starsContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    stars.forEach(star => {

        star.alpha += star.speed;

        if (star.alpha > 1 || star.alpha < 0.15) {
            star.speed *= -1;
        }

        starsContext.beginPath();

        starsContext.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        starsContext.fillStyle =
            `rgba(255, 225, 185, ${star.alpha})`;

        starsContext.fill();

    });

    requestAnimationFrame(drawStars);

}


// ==========================================
// GOLD DUST
// ==========================================

function createGoldDust() {

    const container = document.getElementById("goldDust");

    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("span");

        particle.className = "gold-particle";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (8 + Math.random() * 12) + "s";

        particle.style.animationDelay =
            (Math.random() * 10) + "s";

        container.appendChild(particle);

    }

}


// ==========================================
// FALLING PETALS
// ==========================================

function createPetal() {

    const container = document.getElementById("petalContainer");

    if (!container) return;

    const petal = document.createElement("span");

    petal.className = "petal";

    const petals = ["✿", "❀", "♡", "❁"];

    petal.textContent =
        petals[Math.floor(Math.random() * petals.length)];

    petal.style.left = Math.random() * 100 + "%";

    petal.style.fontSize =
        (10 + Math.random() * 13) + "px";

    const duration = 9 + Math.random() * 8;

    petal.style.animationDuration = duration + "s";

    container.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, duration * 1000);

}


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

resizeCanvases();

drawStars();

drawFireworks();

createGoldDust();

setInterval(createPetal, 700);

updateMusicButton();

welcomeScreen.classList.add("active");

mainExperience.classList.remove("active");

celebrationScreen.classList.remove("active");

musicPlayer.classList.remove("visible");
