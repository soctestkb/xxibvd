const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");
const customMessage = document.getElementById("custom-message");
const imageDrops = document.getElementById("image-drops");
const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const heartLoader = document.querySelector(".cssload-main");
const gifResult = document.querySelector(".gif-result");

let noCount = 0;
let yesScale = 1;
let hasStartedMoving = false;

const messages = ["Итгэлтэй байна уу 🥺", "сайн бодоод үз 🧐", "Please? ❤️", "Удаан байна 🏃‍♂️😂😂", "Тэгвэл гомдлоо шүү 🥲"];
const gifList = ["1.gif", "2.gif", "3.gif", "4.gif", "5.gif", "6.gif", "7.gif", "8.gif", "9.gif", "10.gif", "11.gif"]; // Use your actual gif names

document.addEventListener("mousemove", (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const noBtnRect = noBtn.getBoundingClientRect();
    const btnCenterX = noBtnRect.left + noBtnRect.width / 2;
    const btnCenterY = noBtnRect.top + noBtnRect.height / 2;

    const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

    // If cursor gets close (within 120px)
    if (distance < 120) {
        // Switch to fixed position on first interaction to prevent overlap at start
        if (!hasStartedMoving) {
            noBtn.style.position = "fixed";
            hasStartedMoving = true;
        }

        const angle = Math.atan2(btnCenterY - mouseY, btnCenterX - mouseX);
        const moveDistance = 150;

        let newX = noBtnRect.left + Math.cos(angle) * moveDistance;
        let newY = noBtnRect.top + Math.sin(angle) * moveDistance;

        // Keep on screen
        const padding = 40;
        newX = Math.max(padding, Math.min(newX, window.innerWidth - noBtnRect.width - padding));
        newY = Math.max(padding, Math.min(newY, window.innerHeight - noBtnRect.height - padding));

        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;

        handleDodgeEffects();
    }
});

function handleDodgeEffects() {
    noCount++;

    // 1. Scale Yes Button
    if (yesScale < 8) {
        yesScale += 0.03;
        yesBtn.style.transform = `scale(${yesScale})`;
    }

    // 2. Spawn a PERSISTENT GIF every few dodges
    if (noCount % 10 === 0) {
        const newGif = document.createElement("img");
        newGif.src = gifList[Math.floor(Math.random() * gifList.length)];
        newGif.className = "side-gif-style";

        const side = Math.random() > 0.5 ? "left" : "right";
        if (side === "left") {
            newGif.style.left = Math.random() * 15 + "vw";
        } else {
            newGif.style.right = Math.random() * 15 + "vw";
        }

        newGif.style.top = Math.random() * 80 + 10 + "vh";
        imageDrops.appendChild(newGif);

        // 3. Update Text
        const msgIndex = Math.floor(noCount / 30) % messages.length;
        customMessage.innerText = messages[msgIndex];
    }
}

yesBtn.addEventListener("click", () => {
    questionContainer.style.display = "none";
    imageDrops.style.display = "none";
    heartLoader.style.display = "inherit";
    setTimeout(() => {
        heartLoader.style.display = "none";
        resultContainer.style.display = "inherit";
        gifResult.play();
    }, 3000);
});