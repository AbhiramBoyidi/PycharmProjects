
const audioContext = new (
    window.AudioContext || window.webkitAudioContext
)();

let masterVolume = 0.8;

const masterGain = audioContext.createGain();
masterGain.gain.value = masterVolume;
masterGain.connect(audioContext.destination);

const audioBuffers = new Map();

async function loadSound(soundPath) {
    if (audioBuffers.has(soundPath)) {
        return audioBuffers.get(soundPath);
    }

    const response = await fetch("/static/assets/sounds/" + soundPath);

    if (!response.ok) {
        throw new Error("Unable to load: " + soundPath);
    }

    const arrayBuffer = await response.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

    audioBuffers.set(soundPath, audioBuffer);

    return audioBuffer;
}

async function playSound(soundPath) {
    try {
        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        const buffer = await loadSound(soundPath);

        const source = audioContext.createBufferSource();
        source.buffer = buffer;

        const gain = audioContext.createGain();
        gain.gain.value = 1;

        source.connect(gain);
        gain.connect(masterGain);

        source.start(0);

    } catch (error) {
        console.error(error);
    }
}

function setMasterVolume(value) {
    masterVolume = Number(value);
    masterGain.gain.setValueAtTime(
        masterVolume,
        audioContext.currentTime
    );
}
