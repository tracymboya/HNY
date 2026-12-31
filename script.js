const welcomeScreen = document.getElementById("welcomeScreen");
const mainExperience = document.getElementById("mainExperience");
const celebrationScreen = document.getElementById("celebrationScreen");

const openButton = document.getElementById("openButton");
const celebrateButton = document.getElementById("celebrateButton");
const letterButton = document.getElementById("letterButton");
const feedbackButton = document.getElementById("feedbackButton");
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

const feedbackModal = document.getElementById("feedbackModal");
const closeFeedback = document.getElementById("closeFeedback");
const feedbackDone = document.getElementById("feedbackDone");
const feedbackForm = document.getElementById("feedbackForm");
const feedbackStatus = document.getElementById("feedbackStatus");
const sendMessageButton = document.getElementById("sendMessageButton");
const feedbackCard = document.querySelector(".feedback-card");



const fingerAudio = document.getElementById("fingerAudio");
const pumAudio = document.getElementById("pumAudio");
const heavenAudio = document.getElementById("heavenAudio");
const twinkleAudio = document.getElementById("twinkleAudio");

const letterAudio = document.getElementById("letterAudio");
const happyAudio = document.getElementById("happyAudio");

const countdownSongs = [
    { id: "finger", audio: fingerAudio, name: "Our Song — 01" },
    { id: "pum", audio: pumAudio, name: "Our Song — 02" },
    { id: "heaven", audio: heavenAudio, name: "Our Song — 03" },
    { id: "twinkle", audio: twinkleAudio, name: "Our Song — 04" }
];

const allAudio = [
    fingerAudio,
    pumAudio,
    heavenAudio,
    twinkleAudio,
    letterAudio,
    happyAudio
].filter(Boolean);

let selectedMusic = "finger";
let musicIsPlaying = false;
let letterIsOpen = false;

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const midnightMessage = document.getElementById("midnightMessage");

const NEW_YEAR = new Date("2027-01-01T00:00:00+03:00");

let midnightTriggered = false;



let celebrationActive = false;
let fireworks = [];
let fireworksTimers = [];

let audioContext = null;
let masterGain = null;
let compressor = null;



const starsCanvas = document.getElementById("stars");
const fireworksCanvas = document.getElementById("fireworks");

const starsContext = starsCanvas.getContext("2d");
const fireworksContext = fireworksCanvas.getContext("2d");

let stars = [];


function getAudioContext() {

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return null;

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


function updateMusicButton() {
    musicToggle.textContent = musicIsPlaying ? "Ⅱ" : "▶";
}

function stopAllAudio() {

    allAudio.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });

    happyAudio.onended = null;
    musicIsPlaying = false;

    updateMusicButton();
}

function getSelectedSong() {

    return countdownSongs.find(
        song => song.id === selectedMusic
    ) || countdownSongs[0];

}

function getSelectedAudio() {
    return getSelectedSong().audio;
}

function startCountdownMusic() {

    stopAllAudio();

    const selectedSong = getSelectedSong();
    const currentAudio = selectedSong.audio;

    musicName.textContent = selectedSong.name;

    currentAudio.volume = 0.65;

    currentAudio.play().then(() => {

        musicIsPlaying = true;
        updateMusicButton();

    }).catch(error => {

        console.log("Countdown music could not play:", error);

    });

}

musicToggle.addEventListener("click", () => {

    const currentAudio = getSelectedAudio();

    if (musicIsPlaying) {

        currentAudio.pause();
        musicIsPlaying = false;

    } else {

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

    const currentIndex = countdownSongs.findIndex(
        song => song.id === selectedMusic
    );

    const nextIndex = (currentIndex + 1) % countdownSongs.length;

    selectedMusic = countdownSongs[nextIndex].id;

    startCountdownMusic();

});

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
    feedbackModal.classList.remove("show");

    letterIsOpen = false;

    welcomeScreen.classList.add("active");
    mainExperience.classList.remove("active");
    celebrationScreen.classList.remove("active");

    musicPlayer.classList.remove("visible");

}

openButton.addEventListener("click", showCountdown);

specialButton.addEventListener("click", returnToSpecial);

celebrationSpecialButton.addEventListener("click", returnToSpecial);

backButton.addEventListener("click", () => {
    stopCelebration();
    showCountdown();
});



function openLoveLetter() {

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

    if (mainExperience.classList.contains("active")) {
        startCountdownMusic();
    }

}

letterButton.addEventListener("click", openLoveLetter);

closeLetter.addEventListener("click", closeLoveLetter);

letterDone.addEventListener("click", closeLoveLetter);

letterModal.addEventListener("click", event => {

    if (event.target === letterModal) {
        closeLoveLetter();
    }

});



function openFeedback() {

    feedbackModal.classList.add("show");

}

function closeFeedbackModal() {

    feedbackModal.classList.remove("show");

}

feedbackButton.addEventListener("click", openFeedback);

closeFeedback.addEventListener("click", closeFeedbackModal);

feedbackDone.addEventListener("click", closeFeedbackModal);

feedbackModal.addEventListener("click", event => {

    if (event.target === feedbackModal) {
        closeFeedbackModal();
    }

});



feedbackForm.addEventListener("submit", async event => {

    event.preventDefault();

    feedbackStatus.textContent = "Sending your message... ❤️";

    sendMessageButton.disabled = true;
    sendMessageButton.textContent = "Sending...";

    try {

        const response = await fetch(feedbackForm.action, {
            method: "POST",
            body: new FormData(feedbackForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            feedbackForm.reset();

            feedbackStatus.textContent =
                "Your message reached me, baby. Thank you. ❤️";

            feedbackCard.classList.add("sent");

        } else {

            feedbackStatus.textContent =
                "Oops! Your message couldn't be sent. Please try again. ❤️";

        }

    } catch (error) {

        console.error("Feedback submission error:", error);

        feedbackStatus.textContent =
            "Something went wrong. Please check your connection and try again. ❤️";

    }

    sendMessageButton.disabled = false;
    sendMessageButton.textContent = "Send Message ❤️";

});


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



function createNoiseBuffer(duration) {

    const context = getAudioContext();

    if (!context) return null;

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

function fireworkSound() {

    if (!celebrationActive) return;

    const context = getAudioContext();

    if (!context || !compressor) return;

    const now = context.currentTime;

    // Deep boom

    const boom = context.createOscillator();
    const boomGain = context.createGain();

    boom.type = "sine";

    boom.frequency.setValueAtTime(
        85,
        now
    );

    boom.frequency.exponentialRampToValueAtTime(
        28,
        now + 1.5
    );

    boomGain.gain.setValueAtTime(0.0001, now);

    boomGain.gain.linearRampToValueAtTime(
        0.55,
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

    // Low rumble

    const rumbleBuffer = createNoiseBuffer(1.5);

    if (rumbleBuffer) {

        const rumble = context.createBufferSource();
        rumble.buffer = rumbleBuffer;

        const filter = context.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 350;

        const gain = context.createGain();

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

        rumble.connect(filter);
        filter.connect(gain);
        gain.connect(compressor);

        rumble.start(now);
        rumble.stop(now + 1.5);

    }

    // Short snap

    const snapBuffer = createNoiseBuffer(0.15);

    if (snapBuffer) {

        const snap = context.createBufferSource();
        snap.buffer = snapBuffer;

        const filter = context.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.value = 900;

        const gain = context.createGain();

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

        snap.connect(filter);
        filter.connect(gain);
        gain.connect(compressor);

        snap.start(now);
        snap.stop(now + 0.15);

    }

    // Gentle crackles

    const crackleCount = 10 + Math.floor(Math.random() * 7);

    for (let i = 0; i < crackleCount; i++) {

        const delay = 0.1 + Math.random() * 1.3;
        const time = now + delay;
        const duration = 0.025 + Math.random() * 0.045;

        const buffer = createNoiseBuffer(duration);

        if (!buffer) continue;

        const crackle = context.createBufferSource();
        crackle.buffer = buffer;

        const filter = context.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 1800 + Math.random() * 3000;

        const gain = context.createGain();

        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(0.045, time + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

        crackle.connect(filter);
        filter.connect(gain);
        gain.connect(compressor);

        crackle.start(time);
        crackle.stop(time + duration);

    }

}



const goldColours = [40, 43, 46, 49, 52, 55];
const heartColours = [330, 337, 345];

function chooseFireworkColour(isHeart = false) {

    const palette = isHeart ? heartColours : goldColours;

    return palette[Math.floor(Math.random() * palette.length)];

}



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
        this.speed = 5 + Math.random() * 2;

        this.angle = Math.atan2(
            targetY - startY,
            targetX - startX
        );

        this.isHeart = Math.random() < 0.22;
        this.hue = chooseFireworkColour(this.isHeart);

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
            } else {
                fireworksContext.lineTo(point.x, point.y);
            }

        });

        fireworksContext.lineTo(this.x, this.y);

        fireworksContext.strokeStyle =
            `hsl(${this.hue}, 95%, 75%)`;

        fireworksContext.lineWidth = 2;

        fireworksContext.shadowBlur = 9;
        fireworksContext.shadowColor =
            `hsl(${this.hue}, 100%, 70%)`;

        fireworksContext.stroke();
        fireworksContext.shadowBlur = 0;

    }

    explode() {

        if (this.exploded) return;

        this.exploded = true;

        fireworkSound();

        if (this.isHeart) {

            const particleCount = 85;

            for (let i = 0; i < particleCount; i++) {

                const angle =
                    (i / particleCount) * Math.PI * 2;

                const heartX =
                    16 * Math.pow(Math.sin(angle), 3);

                const heartY =
                    13 * Math.cos(angle)
                    - 5 * Math.cos(2 * angle)
                    - 2 * Math.cos(3 * angle)
                    - Math.cos(4 * angle);

                const spread = 0.22;

                fireworks.push(
                    new FireworkParticle(
                        this.x,
                        this.y,
                        heartX * spread,
                        -heartY * spread,
                        this.hue
                    )
                );

            }

        } else {

            const particleCount =
                65 + Math.floor(Math.random() * 25);

            for (let i = 0; i < particleCount; i++) {

                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 4.5 + 1.5;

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

}


class FireworkParticle {

    constructor(x, y, velocityX, velocityY, hue) {

        this.x = x;
        this.y = y;

        this.velocityX = velocityX;
        this.velocityY = velocityY;

        this.hue = hue + Math.random() * 8 - 4;

        this.alpha = 1;
        this.decay = Math.random() * 0.012 + 0.007;

        this.gravity = 0.035;
        this.size = Math.random() * 2.2 + 1;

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
            `hsla(${this.hue}, 100%, 72%, ${Math.max(0, this.alpha)})`;

        fireworksContext.shadowBlur = 12;

        fireworksContext.shadowColor =
            `hsl(${this.hue}, 100%, 68%)`;

        fireworksContext.fill();

        fireworksContext.shadowBlur = 0;

    }

}


function launchFirework() {

    if (!celebrationActive) return;

    const x = Math.random() * window.innerWidth;

    const targetX =
        70 + Math.random() * Math.max(1, window.innerWidth - 140);

    const targetY =
        60 + Math.random() * (window.innerHeight * 0.5);

    fireworks.push(
        new Firework(
            x,
            window.innerHeight + 10,
            targetX,
            targetY
        )
    );

}

function launchBurst() {

    if (!celebrationActive) return;

    const rocketCount = 3 + Math.floor(Math.random() * 3);

    for (let i = 0; i < rocketCount; i++) {

        const timer = setTimeout(() => {

            if (celebrationActive) {
                launchFirework();
            }

        }, i * (250 + Math.random() * 150));

        fireworksTimers.push(timer);

    }

}

function scheduleRandomFireworks() {

    if (!celebrationActive) return;

    launchBurst();

    const nextDelay = 2600 + Math.random() * 1100;

    const timer = setTimeout(() => {

        if (celebrationActive) {
            scheduleRandomFireworks();
        }

    }, nextDelay);

    fireworksTimers.push(timer);

}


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

        if (item instanceof Firework && item.exploded) {
            fireworks.splice(i, 1);
            continue;
        }

        if (item instanceof FireworkParticle && item.alpha <= 0) {
            fireworks.splice(i, 1);
        }

    }

    requestAnimationFrame(drawFireworks);

}


function startCelebration() {

    if (celebrationScreen.classList.contains("active")) {
        return;
    }

    midnightTriggered = true;

    welcomeScreen.classList.remove("active");
    mainExperience.classList.remove("active");

    celebrationScreen.classList.add("active");

    musicPlayer.classList.remove("visible");

    stopCelebration();
    stopAllAudio();

    getAudioContext();

    celebrationActive = false;
    fireworks = [];

    fireworksContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    happyAudio.pause();
    happyAudio.currentTime = 0;
    happyAudio.volume = 1;

    // Fireworks start ONLY when happy.mp3 finishes.

    happyAudio.onended = function () {

        happyAudio.onended = null;

        if (celebrationScreen.classList.contains("active")) {
            startFireworksShow();
        }

    };

    happyAudio.play().catch(error => {

        console.error(
            "Could not play happy.mp3. Check its filename and location:",
            error
        );

    });

}

function startFireworksShow() {

    if (!celebrationScreen.classList.contains("active")) {
        return;
    }

    celebrationActive = true;

    fireworks = [];

    launchBurst();

    scheduleRandomFireworks();

}

function stopCelebration() {

    celebrationActive = false;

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

celebrateButton.addEventListener("click", startCelebration);

moreButton.addEventListener("click", () => {

    if (!celebrationActive) return;

    launchBurst();

});



function resizeCanvases() {

    const width = window.innerWidth;
    const height = window.innerHeight;
    const ratio = window.devicePixelRatio || 1;

    starsCanvas.width = width * ratio;
    starsCanvas.height = height * ratio;

    fireworksCanvas.width = width * ratio;
    fireworksCanvas.height = height * ratio;

    starsContext.setTransform(ratio, 0, 0, ratio, 0, 0);

    fireworksContext.setTransform(ratio, 0, 0, ratio, 0, 0);

    createStars();

    fireworksContext.clearRect(0, 0, width, height);

}

window.addEventListener("resize", resizeCanvases);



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


function createGoldDust() {

    const container = document.getElementById("goldDust");

    container.innerHTML = "";

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("span");

        particle.className = "gold-particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (8 + Math.random() * 12) + "s";

        particle.style.animationDelay =
            Math.random() * 10 + "s";

        container.appendChild(particle);

    }

}



function createPetal() {

    const container = document.getElementById("petalContainer");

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
