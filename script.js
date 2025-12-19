document.addEventListener("DOMContentLoaded", () => {
    const sobre = document.querySelector(".sobre");
    const carta = document.querySelector(".carta");
    const musica = document.getElementById("musica");

    if (!sobre) {
        console.error("No se encontró el sobre");
        return;
    }

    sobre.addEventListener("click", () => {
        sobre.classList.add("abierto");

musica.volume = 1;
musica.play();


        let v = 0;
        const fade = setInterval(() => {
            if (v < 1) {
                v += 0.05;
                musica.volume = v;
            } else {
                clearInterval(fade);
            }
        }, 200);

        setTimeout(() => {
            sobre.style.display = "none";
            carta.style.display = "block";
        }, 1000);
    });
});
