
function createDrumPads(instruments) {

    const container = document.getElementById("drumContainer");

    container.innerHTML = "";

    instruments.forEach(instrument => {

        const button = document.createElement("button");

        button.className = "drum-pad";

        button.innerHTML = `
            <strong>${instrument.name}</strong>
            <br><br>
            <small>Key: ${instrument.key}</small>
        `;

        button.addEventListener("click", () => {
            playSound(instrument.sound);

            button.classList.add("active");

            setTimeout(() => {
                button.classList.remove("active");
            }, 120);
        });

        container.appendChild(button);
    });
}
