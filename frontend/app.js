
let allKits = {};

async function initializeStudio() {

    try {
        const response = await fetch("/api/instruments");

        if (!response.ok) {
            throw new Error("Could not load instruments");
        }

        allKits = await response.json();

        loadKit("acoustic");

    } catch (error) {
        console.error(error);
        document.getElementById("drumContainer").textContent =
            "Unable to load drum kits.";
    }
}

function loadKit(kitName) {

    const instruments = allKits[kitName] || [];

    createDrumPads(instruments);
}

document.getElementById("kitSelect").addEventListener(
    "change",
    event => loadKit(event.target.value)
);

document.getElementById("volume").addEventListener(
    "input",
    event => setMasterVolume(event.target.value)
);

initializeStudio();
