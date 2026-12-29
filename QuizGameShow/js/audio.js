/* =====================================
   QUIZ GAME SHOW - AUDIO SYSTEM
===================================== */

let soundEnabled = true;

let audioContext = null;


/* =====================================
   INITIALIZE AUDIO
===================================== */

function initializeAudio() {

    try {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (AudioContextClass && !audioContext) {
            audioContext = new AudioContextClass();
        }

        if (audioContext && audioContext.state === "suspended") {
            audioContext.resume();
        }

    } catch (error) {

        console.warn("Audio initialization failed:", error);

    }

}


/* =====================================
   PLAY SOUND
===================================== */

function playSound(type = "click") {

    if (!soundEnabled) return;

    try {

        initializeAudio();

        if (!audioContext) return;

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        const sounds = {

            click: {
                frequency: 450,
                duration: 0.08,
                volume: 0.08
            },

            correct: {
                frequency: 750,
                duration: 0.18,
                volume: 0.12
            },

            wrong: {
                frequency: 220,
                duration: 0.25,
                volume: 0.10
            },

            tick: {
                frequency: 550,
                duration: 0.05,
                volume: 0.04
            },

            win: {
                frequency: 900,
                duration: 0.35,
                volume: 0.12
            },

            timeout: {
                frequency: 180,
                duration: 0.35,
                volume: 0.10
            }

        };

        const selectedSound = sounds[type] || sounds.click;

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            selectedSound.frequency,
            audioContext.currentTime
        );

        gainNode.gain.setValueAtTime(
            selectedSound.volume,
            audioContext.currentTime
        );

        gainNode.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + selectedSound.duration
        );

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + selectedSound.duration
        );

    } catch (error) {

        console.warn("Sound playback failed:", error);

    }

}


/* =====================================
   TOGGLE SOUND
===================================== */

function toggleSound() {

    soundEnabled = !soundEnabled;

    updateSoundButton();

    if (soundEnabled) {
        playSound("click");
    }

    return soundEnabled;

}


/* =====================================
   UPDATE SOUND BUTTON
===================================== */

function updateSoundButton() {

    const soundBtn = document.getElementById("soundBtn");

    if (!soundBtn) return;

    soundBtn.textContent = soundEnabled ? "🔊" : "🔇";

    soundBtn.title = soundEnabled
        ? "Turn sound off"
        : "Turn sound on";

}


/* =====================================
   AUDIO INITIALIZATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    updateSoundButton();

});

console.log("Quiz Game Show audio initialized successfully!");