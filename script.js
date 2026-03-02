// Generate Love Background
const heartsContainer = document.querySelector(".hearts-bg");

for (let i = 0; i < 30; i++) {
    let heart = document.createElement("span");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration = Math.random() * 5 + 5 + "s";
    heartsContainer.appendChild(heart);
}

// Show Surprise
function showSurprise() {
    const surprise = document.getElementById("surprise-content");
    surprise.classList.remove("hidden");

    // Tambah efek love meledak
    for (let i = 0; i < 15; i++) {
        let heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";
        heart.style.fontSize = "25px";
        heart.style.animation = "fadeOut 2s forwards";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 2000);
    }
}

// Tambahan animasi fadeOut
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeOut {
    0% {opacity: 1; transform: scale(1);}
    100% {opacity: 0; transform: scale(2);}
}`;
document.head.appendChild(style);