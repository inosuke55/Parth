/* =========================
   TYPING EFFECT
========================= */

const text =
"May your special day be as beautiful as your heart ✨";

let index = 0;

function typeText() {

    if (index < text.length) {

        document.getElementById("typingText")
            .textContent += text.charAt(index);

        index++;

        setTimeout(typeText, 55);
    }
}

typeText();


/* =========================
   PARTICLES
========================= */

const particleContainer =
document.getElementById("particles");

for (let i = 0; i < 100; i++) {

    const particle =
    document.createElement("div");

    particle.classList.add("particle");

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.animationDuration =
        (Math.random() * 8 + 5) + "s";

    particle.style.animationDelay =
        Math.random() * 8 + "s";

    particle.style.opacity =
        Math.random();

    particleContainer.appendChild(particle);
}


/* =========================
   MUSIC
========================= */

const music =
document.getElementById("birthdayMusic");

const musicBtn =
document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (!playing) {

        music.play();

        musicBtn.innerHTML =
            "🔊 Music ON";

        playing = true;

    } else {

        music.pause();

        musicBtn.innerHTML =
            "🎵 Music";

        playing = false;
    }
});


/* =========================
   SURPRISE POPUP
========================= */

function openSurprise() {

    document
        .getElementById("surprise")
        .classList.add("active");

    createConfetti(150);
}

function closeSurprise() {

    document
        .getElementById("surprise")
        .classList.remove("active");
}


/* =========================
   GIFT
========================= */

function openGift() {

    createConfetti(200);

    alert(
        "🎁 Your surprise is filled with happiness, love and beautiful memories! ❤️"
    );
}


/* =========================
   WISH
========================= */

function makeWish() {

    createConfetti(250);

    document.querySelector(".wish-text")
        .innerHTML =
        "✨ Your wish has been sent to the universe... ✨";

    document.querySelector(".wish-btn")
        .innerHTML =
        "WISH MADE ❤️";
}


/* =========================
   CONFETTI
========================= */

function createConfetti(amount) {

    for (let i = 0; i < amount; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top =
            "-20px";

        confetti.style.width =
            Math.random() * 8 + 5 + "px";

        confetti.style.height =
            Math.random() * 12 + 8 + "px";

        const colors = [
            "#ffd76a",
            "#ffffff",
            "#e8b94f",
            "#ff4d6d",
            "#ffb703"
        ];

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            Math.random() * 2 + 2 + "s";

        confetti.style.animationDelay =
            Math.random() * 1 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}


/* =========================
   AUTO CONFETTI
========================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        createConfetti(80);

    }, 1500);

});