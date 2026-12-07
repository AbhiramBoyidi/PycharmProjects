
document.addEventListener("keydown", async (event) => {

    if (event.repeat) return;

    const key = event.key.toUpperCase();

    const instruments = allKits[
        document.getElementById("kitSelect").value
    ] || [];

    const instrument = instruments.find(
        item => item.key.toUpperCase() === key
    );

    if (instrument) {
        await playSound(instrument.sound);
    }
});
